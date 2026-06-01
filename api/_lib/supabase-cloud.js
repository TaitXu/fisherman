const { sanitizeDeviceId, sanitizePlayerId } = require("./cloud-store");

const SUPABASE_URL = String(process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim().replace(/\/$/, "");
const SUPABASE_SERVICE_ROLE_KEY = String(process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
const SUPABASE_ANON_KEY = String(process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
const SUPABASE_API_KEY = SUPABASE_SERVICE_ROLE_KEY || SUPABASE_ANON_KEY;
const SUPABASE_REST_URL = SUPABASE_URL ? `${SUPABASE_URL}/rest/v1` : "";
const MAX_PENDING_CATCHES = 80;
const MAX_EVENT_LOG = 120;

const hasSupabaseCloudConfig = () => Boolean(SUPABASE_REST_URL && SUPABASE_API_KEY);
const createSessionKey = (playerId, deviceId) => `${playerId}::${deviceId}`;

const createHeaders = ({ prefer } = {}) => {
  const headers = {
    apikey: SUPABASE_API_KEY,
    Authorization: `Bearer ${SUPABASE_API_KEY}`,
    "Content-Type": "application/json",
  };
  if (prefer) {
    headers.Prefer = prefer;
  }
  return headers;
};

const tableUrl = (table, query = "") => `${SUPABASE_REST_URL}/${table}${query}`;

const requestSupabase = async (table, { method = "GET", query = "", body, prefer } = {}) => {
  const response = await fetch(tableUrl(table, query), {
    method,
    headers: createHeaders({ prefer }),
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(text || `Supabase request failed with HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
};

const ensureSession = async (playerId, deviceId) => {
  const safePlayerId = sanitizePlayerId(playerId);
  const safeDeviceId = sanitizeDeviceId(deviceId);
  const key = createSessionKey(safePlayerId, safeDeviceId);
  const query =
    `?select=*` +
    `&key=eq.${encodeURIComponent(key)}` +
    `&limit=1`;
  const rows = (await requestSupabase("cloud_sessions", { query })) || [];
  if (rows[0]) {
    return rows[0];
  }

  const now = new Date().toISOString();
  const inserted = await requestSupabase("cloud_sessions", {
    method: "POST",
    body: {
      key,
      player_id: safePlayerId,
      device_id: safeDeviceId,
      board_model: "ESP32-C3 Pro",
      target_board_model: "ESP32S3Touch",
      last_player_state: null,
      last_device_shadow: null,
      pending_catch_events: [],
      last_event_id: 0,
      last_device_online_at: null,
      last_sync_at: null,
      last_mobile_bind_at: null,
      last_updated_at: now,
    },
    prefer: "return=representation",
  });
  return Array.isArray(inserted) ? inserted[0] : inserted;
};

const appendEvent = async (sessionKey, nextEventId, payload) => {
  await requestSupabase("cloud_event_log", {
    method: "POST",
    body: {
      session_key: sessionKey,
      event_id: nextEventId,
      payload,
      received_at: new Date().toISOString(),
    },
    prefer: "return=minimal",
  });

  const pruneQuery =
    `?select=id` +
    `&session_key=eq.${encodeURIComponent(sessionKey)}` +
    `&order=event_id.desc` +
    `&offset=${MAX_EVENT_LOG}`;
  const overflowRows = (await requestSupabase("cloud_event_log", { query: pruneQuery })) || [];
  if (!overflowRows.length) {
    return;
  }

  const ids = overflowRows.map((row) => row.id).filter(Boolean);
  if (!ids.length) {
    return;
  }

  await requestSupabase("cloud_event_log", {
    method: "DELETE",
    query: `?id=in.(${ids.map((id) => encodeURIComponent(id)).join(",")})`,
    prefer: "return=minimal",
  });
};

const sessionSummary = (session) => ({
  key: session.key,
  playerId: session.player_id,
  deviceId: session.device_id,
  boardModel: session.board_model,
  targetBoardModel: session.target_board_model,
  lastDeviceOnlineAt: session.last_device_online_at,
  lastSyncAt: session.last_sync_at,
  lastUpdatedAt: session.last_updated_at,
  pendingCatchCount: Array.isArray(session.pending_catch_events) ? session.pending_catch_events.length : 0,
  lastEventId: Number(session.last_event_id) || 0,
});

const createDeviceShadow = (session) => ({
  type: "device_shadow",
  playerId: session.player_id,
  deviceId: session.device_id,
  boardModel: session.board_model,
  pendingCatches: Array.isArray(session.pending_catch_events) ? session.pending_catch_events : [],
  serverSyncedAt: new Date().toISOString(),
});

const updateSession = async (sessionKey, patch) => {
  const updated = await requestSupabase("cloud_sessions", {
    method: "PATCH",
    query: `?key=eq.${encodeURIComponent(sessionKey)}`,
    body: patch,
    prefer: "return=representation",
  });
  return Array.isArray(updated) ? updated[0] : updated;
};

const handleCloudEventWithSupabase = async (payload) => {
  const playerId = sanitizePlayerId(payload.playerId);
  const deviceId = sanitizeDeviceId(payload.deviceId);
  let session = await ensureSession(playerId, deviceId);
  const type = String(payload?.type || "");
  const now = new Date().toISOString();
  let nextEventId = Number(session.last_event_id) || 0;

  const storeEvent = async (eventPayload) => {
    nextEventId += 1;
    await appendEvent(session.key, nextEventId, eventPayload);
  };

  if (type === "mobile_bind") {
    session = await updateSession(session.key, {
      last_mobile_bind_at: now,
      last_updated_at: now,
    });
    return {
      ok: true,
      type: "sync_ack",
      playerId,
      deviceId,
      serverMessage: "Mobile bound to cloud session.",
      playerState: session.last_player_state,
      deviceShadow: session.last_device_shadow,
      pendingCatchEvents: session.pending_catch_events || [],
      session: sessionSummary(session),
    };
  }

  if (type === "device_online" || type === "device_hello") {
    const boardModel = payload.boardModel || session.board_model;
    const deviceShadow = {
      ...createDeviceShadow({
        ...session,
        board_model: boardModel,
      }),
    };
    await storeEvent({
      ...payload,
      playerId,
      deviceId,
    });
    session = await updateSession(session.key, {
      board_model: boardModel,
      last_device_online_at: now,
      last_device_shadow: deviceShadow,
      last_updated_at: now,
      last_event_id: nextEventId,
    });
    return {
      ok: true,
      type: "sync_ack",
      playerId,
      deviceId,
      serverMessage: "Device online state stored.",
      playerState: session.last_player_state,
      deviceShadow: session.last_device_shadow,
      session: sessionSummary(session),
    };
  }

  if (type === "cloud_state_sync") {
    session = await updateSession(session.key, {
      last_player_state: payload.playerState ?? null,
      last_sync_at: now,
      last_updated_at: now,
    });
    return {
      ok: true,
      type: "sync_ack",
      playerId,
      deviceId,
      serverMessage: "Player state stored in cloud.",
      session: sessionSummary(session),
    };
  }

  if (type === "device_catch_event" || type === "button_pressed" || type === "catch_request") {
    const requestId = payload.requestId || `${deviceId}-${Date.now()}`;
    const pending = Array.isArray(session.pending_catch_events) ? session.pending_catch_events.slice() : [];
    const alreadyQueued = pending.some((item) => item.requestId === requestId);
    if (!alreadyQueued) {
      pending.push({
        ...payload,
        playerId,
        deviceId,
        requestId,
      });
      if (pending.length > MAX_PENDING_CATCHES) {
        pending.splice(0, pending.length - MAX_PENDING_CATCHES);
      }
      await storeEvent({
        ...payload,
        playerId,
        deviceId,
        requestId,
      });
    }
    const deviceShadow = {
      ...createDeviceShadow({
        ...session,
        pending_catch_events: pending,
      }),
    };
    session = await updateSession(session.key, {
      pending_catch_events: pending,
      last_device_shadow: deviceShadow,
      last_updated_at: now,
      last_event_id: nextEventId,
    });
    return {
      ok: true,
      type: "sync_ack",
      playerId,
      deviceId,
      requestId,
      serverMessage: "Catch event queued for mobile sync.",
      session: sessionSummary(session),
    };
  }

  if (type === "catch_resolved") {
    const pending = (session.pending_catch_events || []).filter((item) => item.requestId !== payload.requestId);
    const patch = {
      pending_catch_events: pending,
      last_device_shadow: createDeviceShadow({
        ...session,
        pending_catch_events: pending,
      }),
      last_updated_at: now,
    };
    if (payload.playerState) {
      patch.last_player_state = payload.playerState;
      patch.last_sync_at = now;
    }
    session = await updateSession(session.key, patch);
    return {
      ok: true,
      type: "sync_ack",
      playerId,
      deviceId,
      serverMessage: `Catch ${payload.requestId || ""} resolved.`.trim(),
      session: sessionSummary(session),
    };
  }

  if (type === "device_shadow" || type === "device_state") {
    const nextShadow = {
      ...payload,
      pendingCatches: Array.isArray(payload.pendingCatches) ? payload.pendingCatches : session.pending_catch_events || [],
    };
    await storeEvent(nextShadow);
    session = await updateSession(session.key, {
      last_device_shadow: nextShadow,
      last_updated_at: now,
      last_event_id: nextEventId,
    });
    return {
      ok: true,
      type: "sync_ack",
      playerId,
      deviceId,
      serverMessage: "Device shadow stored.",
      session: sessionSummary(session),
    };
  }

  if (type === "sync_request") {
    session = await updateSession(session.key, {
      last_updated_at: now,
    });
    return {
      ok: true,
      type: "sync_ack",
      playerId,
      deviceId,
      serverMessage: "Sync snapshot returned.",
      playerState: session.last_player_state,
      deviceShadow: session.last_device_shadow,
      pendingCatchEvents: session.pending_catch_events || [],
      session: sessionSummary(session),
    };
  }

  session = await updateSession(session.key, {
    last_updated_at: now,
  });
  return {
    ok: true,
    type: "sync_ack",
    playerId,
    deviceId,
    serverMessage: `Event stored without special handling: ${type || "unknown"}`,
    session: sessionSummary(session),
  };
};

const getCloudSessionSnapshotWithSupabase = async ({ playerId, deviceId, afterEventId = 0 }) => {
  const session = await ensureSession(playerId, deviceId);
  const safeAfterEventId = Number.isFinite(afterEventId) ? afterEventId : 0;
  const eventQuery =
    `?select=event_id,received_at,payload` +
    `&session_key=eq.${encodeURIComponent(session.key)}` +
    `&event_id=gt.${safeAfterEventId}` +
    `&order=event_id.asc` +
    `&limit=${MAX_EVENT_LOG}`;
  const newEvents = (await requestSupabase("cloud_event_log", { query: eventQuery })) || [];

  return {
    ok: true,
    session: sessionSummary(session),
    playerState: session.last_player_state,
    deviceShadow: session.last_device_shadow,
    pendingCatchEvents: session.pending_catch_events || [],
    newEvents: newEvents.map((event) => ({
      eventId: event.event_id,
      receivedAt: event.received_at,
      payload: event.payload,
    })),
    lastEventId: Number(session.last_event_id) || 0,
  };
};

module.exports = {
  getCloudSessionSnapshotWithSupabase,
  handleCloudEventWithSupabase,
  hasSupabaseCloudConfig,
};
