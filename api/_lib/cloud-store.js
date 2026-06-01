const fs = require("node:fs/promises");
const path = require("node:path");

const BLOB_PATHNAME = "fisherman/cloud-sync/store.json";
const LOCAL_STORE_PATH = path.join(process.cwd(), ".local", "cloud-sync-store.json");
const MAX_EVENT_LOG = 120;
const MAX_PENDING_CATCHES = 80;
const MAX_BOTTLE_HISTORY = 200;

const createEmptyStore = () => ({
  schemaVersion: 2,
  sessions: {},
  driftBottles: [],
  playerNotes: {},
});

const ensureLocalStoreDir = async () => {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
};

const shouldUseBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

const readLocalStore = async () => {
  try {
    const text = await fs.readFile(LOCAL_STORE_PATH, "utf8");
    return { data: JSON.parse(text), etag: null };
  } catch (error) {
    if (error && error.code === "ENOENT") {
      return { data: createEmptyStore(), etag: null };
    }
    throw error;
  }
};

const writeLocalStore = async (data) => {
  await ensureLocalStoreDir();
  await fs.writeFile(LOCAL_STORE_PATH, `${JSON.stringify(data, null, 2)}\n`, "utf8");
};

const readBlobStore = async () => {
  const { get } = require("@vercel/blob");
  const result = await get(BLOB_PATHNAME, { access: "private" }).catch(() => null);
  if (!result || result.statusCode !== 200 || !result.body) {
    return { data: createEmptyStore(), etag: null };
  }

  const text = await new Response(result.body).text();
  return {
    data: JSON.parse(text),
    etag: result.etag ?? null,
  };
};

const writeBlobStore = async (data, etag = null) => {
  const { put } = require("@vercel/blob");
  const options = {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  };

  if (etag) {
    options.ifMatch = etag;
  }

  const result = await put(BLOB_PATHNAME, JSON.stringify(data), options);
  return result.etag ?? null;
};

const withStore = async (mutate, { retries = 3 } = {}) => {
  for (let attempt = 0; attempt < retries; attempt += 1) {
    const storage = shouldUseBlob() ? await readBlobStore() : await readLocalStore();
    const draft = storage.data ?? createEmptyStore();
    const result = await mutate(draft);

    if (shouldUseBlob()) {
      try {
        const nextEtag = await writeBlobStore(draft, storage.etag);
        return { result, data: draft, etag: nextEtag };
      } catch (error) {
        if (attempt < retries - 1) {
          continue;
        }
        throw error;
      }
    } else {
      await writeLocalStore(draft);
      return { result, data: draft, etag: null };
    }
  }

  throw new Error("Failed to update cloud sync store");
};

const createSessionKey = (playerId, deviceId) => `${playerId}::${deviceId}`;

const sanitizePlayerId = (value) => String(value || "player-demo-001").trim() || "player-demo-001";
const sanitizeDeviceId = (value) => String(value || "esp32c3-demo-001").trim() || "esp32c3-demo-001";
const sanitizeBottleText = (value, maxLength = 120) => String(value || "").replace(/\s+/g, " ").trim().slice(0, maxLength);
const createBottleId = () => `bottle-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const ensureStoreShape = (store) => {
  if (!store || typeof store !== "object") {
    return createEmptyStore();
  }

  if (!store.sessions || typeof store.sessions !== "object") {
    store.sessions = {};
  }
  if (!Array.isArray(store.driftBottles)) {
    store.driftBottles = [];
  }
  if (!store.playerNotes || typeof store.playerNotes !== "object") {
    store.playerNotes = {};
  }
  if (!store.schemaVersion || store.schemaVersion < 2) {
    store.schemaVersion = 2;
  }
  return store;
};

const ensurePlayerNotes = (store, playerId) => {
  const safePlayerId = sanitizePlayerId(playerId);
  if (!Array.isArray(store.playerNotes[safePlayerId])) {
    store.playerNotes[safePlayerId] = [];
  }
  return store.playerNotes[safePlayerId];
};

const getSession = (store, playerId, deviceId) => {
  ensureStoreShape(store);
  const safePlayerId = sanitizePlayerId(playerId);
  const safeDeviceId = sanitizeDeviceId(deviceId);
  const key = createSessionKey(safePlayerId, safeDeviceId);

  if (!store.sessions[key]) {
    store.sessions[key] = {
      key,
      playerId: safePlayerId,
      deviceId: safeDeviceId,
      boardModel: "ESP32-C3 Pro",
      targetBoardModel: "ESP32S3Touch",
      lastPlayerState: null,
      lastDeviceShadow: null,
      pendingCatchEvents: [],
      eventLog: [],
      lastEventId: 0,
      lastDeviceOnlineAt: null,
      lastSyncAt: null,
      lastMobileBindAt: null,
      lastUpdatedAt: new Date().toISOString(),
    };
  }

  return store.sessions[key];
};

const appendEvent = (session, payload) => {
  session.lastEventId += 1;
  session.eventLog.push({
    eventId: session.lastEventId,
    receivedAt: new Date().toISOString(),
    payload,
  });

  if (session.eventLog.length > MAX_EVENT_LOG) {
    session.eventLog = session.eventLog.slice(-MAX_EVENT_LOG);
  }
};

const createDeviceShadow = (session) => ({
  type: "device_shadow",
  playerId: session.playerId,
  deviceId: session.deviceId,
  boardModel: session.boardModel,
  pendingCatches: session.pendingCatchEvents,
  serverSyncedAt: new Date().toISOString(),
});

const sessionSummary = (session) => ({
  key: session.key,
  playerId: session.playerId,
  deviceId: session.deviceId,
  boardModel: session.boardModel,
  targetBoardModel: session.targetBoardModel,
  lastDeviceOnlineAt: session.lastDeviceOnlineAt,
  lastSyncAt: session.lastSyncAt,
  lastUpdatedAt: session.lastUpdatedAt,
  pendingCatchCount: session.pendingCatchEvents.length,
  lastEventId: session.lastEventId,
});

const handleCloudEvent = (session, payload) => {
  const type = String(payload?.type || "");
  const now = new Date().toISOString();

  if (type === "mobile_bind") {
    session.lastMobileBindAt = now;
    session.lastUpdatedAt = now;
    return {
      ok: true,
      type: "sync_ack",
      playerId: session.playerId,
      deviceId: session.deviceId,
      serverMessage: "Mobile bound to cloud session.",
      playerState: session.lastPlayerState,
      deviceShadow: session.lastDeviceShadow,
      pendingCatchEvents: session.pendingCatchEvents,
      session: sessionSummary(session),
    };
  }

  if (type === "device_online" || type === "device_hello") {
    session.boardModel = payload.boardModel || session.boardModel;
    session.lastDeviceOnlineAt = now;
    session.lastDeviceShadow = createDeviceShadow(session);
    session.lastUpdatedAt = now;
    appendEvent(session, payload);
    return {
      ok: true,
      type: "sync_ack",
      playerId: session.playerId,
      deviceId: session.deviceId,
      serverMessage: "Device online state stored.",
      playerState: session.lastPlayerState,
      deviceShadow: session.lastDeviceShadow,
      session: sessionSummary(session),
    };
  }

  if (type === "cloud_state_sync") {
    session.lastPlayerState = payload.playerState ?? null;
    session.lastSyncAt = now;
    session.lastUpdatedAt = now;
    return {
      ok: true,
      type: "sync_ack",
      playerId: session.playerId,
      deviceId: session.deviceId,
      serverMessage: "Player state stored in cloud.",
      session: sessionSummary(session),
    };
  }

  if (type === "device_catch_event" || type === "button_pressed" || type === "catch_request") {
    const requestId = payload.requestId || `${session.deviceId}-${Date.now()}`;
    const alreadyQueued = session.pendingCatchEvents.some((item) => item.requestId === requestId);
    if (!alreadyQueued) {
      session.pendingCatchEvents.push({
        ...payload,
        requestId,
      });
      if (session.pendingCatchEvents.length > MAX_PENDING_CATCHES) {
        session.pendingCatchEvents = session.pendingCatchEvents.slice(-MAX_PENDING_CATCHES);
      }
      appendEvent(session, {
        ...payload,
        requestId,
      });
    }
    session.lastDeviceShadow = createDeviceShadow(session);
    session.lastUpdatedAt = now;
    return {
      ok: true,
      type: "sync_ack",
      playerId: session.playerId,
      deviceId: session.deviceId,
      requestId,
      serverMessage: "Catch event queued for mobile sync.",
      session: sessionSummary(session),
    };
  }

  if (type === "catch_resolved") {
    session.pendingCatchEvents = session.pendingCatchEvents.filter((item) => item.requestId !== payload.requestId);
    if (payload.playerState) {
      session.lastPlayerState = payload.playerState;
      session.lastSyncAt = now;
    }
    session.lastDeviceShadow = createDeviceShadow(session);
    session.lastUpdatedAt = now;
    return {
      ok: true,
      type: "sync_ack",
      playerId: session.playerId,
      deviceId: session.deviceId,
      serverMessage: `Catch ${payload.requestId || ""} resolved.`.trim(),
      session: sessionSummary(session),
    };
  }

  if (type === "device_shadow" || type === "device_state") {
    session.lastDeviceShadow = {
      ...payload,
      pendingCatches: Array.isArray(payload.pendingCatches) ? payload.pendingCatches : session.pendingCatchEvents,
    };
    session.lastUpdatedAt = now;
    appendEvent(session, session.lastDeviceShadow);
    return {
      ok: true,
      type: "sync_ack",
      playerId: session.playerId,
      deviceId: session.deviceId,
      serverMessage: "Device shadow stored.",
      session: sessionSummary(session),
    };
  }

  if (type === "sync_request") {
    session.lastUpdatedAt = now;
    return {
      ok: true,
      type: "sync_ack",
      playerId: session.playerId,
      deviceId: session.deviceId,
      serverMessage: "Sync snapshot returned.",
      playerState: session.lastPlayerState,
      deviceShadow: session.lastDeviceShadow,
      pendingCatchEvents: session.pendingCatchEvents,
      session: sessionSummary(session),
    };
  }

  session.lastUpdatedAt = now;
  return {
    ok: true,
    type: "sync_ack",
    playerId: session.playerId,
    deviceId: session.deviceId,
    serverMessage: `Event stored without special handling: ${type || "unknown"}`,
    session: sessionSummary(session),
  };
};

const getSessionSnapshot = (session, afterEventId = 0) => ({
  ok: true,
  session: sessionSummary(session),
  playerState: session.lastPlayerState,
  deviceShadow: session.lastDeviceShadow,
  pendingCatchEvents: session.pendingCatchEvents,
  newEvents: session.eventLog.filter((event) => event.eventId > afterEventId),
  lastEventId: session.lastEventId,
});

const createDriftBottle = (store, { playerId, content, alias = "" }) => {
  ensureStoreShape(store);
  const safePlayerId = sanitizePlayerId(playerId);
  const safeContent = sanitizeBottleText(content, 160);
  const safeAlias = sanitizeBottleText(alias, 24);

  if (!safeContent) {
    throw new Error("Bottle content is required");
  }

  const bottle = {
    id: createBottleId(),
    content: safeContent,
    status: "active",
    seaOwnerId: safePlayerId,
    createdBy: safePlayerId,
    authorAlias: safeAlias || "匿名钓手",
    createdAt: new Date().toISOString(),
    caughtBy: null,
    caughtAt: null,
  };

  store.driftBottles.unshift(bottle);
  store.driftBottles = store.driftBottles.slice(0, MAX_BOTTLE_HISTORY);
  return bottle;
};

const getDriftBottleSnapshot = (store, playerId) => {
  ensureStoreShape(store);
  const safePlayerId = sanitizePlayerId(playerId);
  const notes = ensurePlayerNotes(store, safePlayerId);
  const seaPool = store.driftBottles.filter((bottle) => bottle.status === "active");

  return {
    ok: true,
    seaPool,
    playerNotes: [...notes].sort((a, b) => String(b.caughtAt).localeCompare(String(a.caughtAt))),
    playerId: safePlayerId,
  };
};

const catchDriftBottle = (store, playerId) => {
  ensureStoreShape(store);
  const safePlayerId = sanitizePlayerId(playerId);
  const notes = ensurePlayerNotes(store, safePlayerId);
  const foreignBottles = store.driftBottles.filter((bottle) => bottle.status === "active" && bottle.createdBy !== safePlayerId);
  const availableBottles = foreignBottles.length
    ? foreignBottles
    : store.driftBottles.filter((bottle) => bottle.status === "active");

  if (!availableBottles.length) {
    return {
      ok: true,
      caughtBottle: null,
      playerNotes: [...notes].sort((a, b) => String(b.caughtAt).localeCompare(String(a.caughtAt))),
      playerId: safePlayerId,
    };
  }

  const bottle = availableBottles[Math.floor(Math.random() * availableBottles.length)];
  bottle.status = "caught";
  bottle.caughtBy = safePlayerId;
  bottle.caughtAt = new Date().toISOString();

  const note = {
    bottleId: bottle.id,
    content: bottle.content,
    caughtAt: bottle.caughtAt,
    authorAlias: bottle.authorAlias,
    createdBy: bottle.createdBy,
    seaOwnerId: bottle.seaOwnerId,
  };

  const existingIndex = notes.findIndex((item) => item.bottleId === bottle.id);
  if (existingIndex >= 0) {
    notes[existingIndex] = note;
  } else {
    notes.unshift(note);
  }
  store.playerNotes[safePlayerId] = notes.slice(0, MAX_BOTTLE_HISTORY);

  return {
    ok: true,
    caughtBottle: note,
    playerNotes: [...store.playerNotes[safePlayerId]].sort((a, b) => String(b.caughtAt).localeCompare(String(a.caughtAt))),
    playerId: safePlayerId,
  };
};

module.exports = {
  catchDriftBottle,
  createDriftBottle,
  getSession,
  getSessionSnapshot,
  getDriftBottleSnapshot,
  handleCloudEvent,
  sanitizeDeviceId,
  sanitizeBottleText,
  sanitizePlayerId,
  withStore,
};
