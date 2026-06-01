const { readJsonBody, sendJson, setCors } = require("./_lib/http");
const { sanitizeBottleText, sanitizePlayerId } = require("./_lib/cloud-store");

const SUPABASE_URL = String(process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim().replace(/\/$/, "");
const SUPABASE_SERVICE_ROLE_KEY = String(process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
const SUPABASE_ANON_KEY = String(process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
const SUPABASE_API_KEY = SUPABASE_SERVICE_ROLE_KEY || SUPABASE_ANON_KEY;
const SUPABASE_REST_URL = SUPABASE_URL ? `${SUPABASE_URL}/rest/v1` : "";
const MAX_NOTE_RESULTS = 200;

const hasSupabaseConfig = () => Boolean(SUPABASE_REST_URL && SUPABASE_API_KEY);

const createBottleId = () => `bottle-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const createSupabaseHeaders = ({ prefer } = {}) => {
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

const buildUrl = (table, query = "") => `${SUPABASE_REST_URL}/${table}${query}`;

const requestSupabase = async (table, { method = "GET", query = "", body, prefer } = {}) => {
  const response = await fetch(buildUrl(table, query), {
    method,
    headers: createSupabaseHeaders({ prefer }),
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    const message = errorText || `Supabase request failed with HTTP ${response.status}`;
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
};

const getPlayerNotes = async (playerId) => {
  const safePlayerId = sanitizePlayerId(playerId);
  const query =
    `?select=bottle_id,content,caught_at,created_by,sea_owner_id,author_alias` +
    `&user_id=eq.${encodeURIComponent(safePlayerId)}` +
    `&order=caught_at.desc` +
    `&limit=${MAX_NOTE_RESULTS}`;
  const rows = (await requestSupabase("player_notes", { query })) || [];
  return rows.map((row) => ({
    bottleId: row.bottle_id,
    content: row.content,
    caughtAt: row.caught_at,
    authorAlias: row.author_alias || "匿名钓手",
    createdBy: row.created_by || "",
    seaOwnerId: row.sea_owner_id || "",
  }));
};

const getSeaPool = async () => {
  const query = `?select=id,content,status,created_by,sea_owner_id,author_alias,created_at&status=eq.active&order=created_at.desc`;
  return (await requestSupabase("drift_bottles", { query })) || [];
};

const getSnapshot = async (playerId) => {
  const [seaPool, playerNotes] = await Promise.all([getSeaPool(), getPlayerNotes(playerId)]);
  return {
    ok: true,
    playerId: sanitizePlayerId(playerId),
    seaPool,
    playerNotes,
  };
};

const sendBottle = async ({ playerId, content, alias = "" }) => {
  const safePlayerId = sanitizePlayerId(playerId);
  const safeContent = sanitizeBottleText(content, 160);
  const safeAlias = sanitizeBottleText(alias, 24) || "匿名钓手";

  if (!safeContent) {
    throw new Error("Bottle content is required");
  }

  const bottleId = createBottleId();
  const body = {
    id: bottleId,
    content: safeContent,
    status: "active",
    created_by: safePlayerId,
    sea_owner_id: safePlayerId,
    author_alias: safeAlias,
  };

  const inserted = await requestSupabase("drift_bottles", {
    method: "POST",
    body,
    prefer: "return=representation",
  });

  const snapshot = await getSnapshot(safePlayerId);
  return {
    ...snapshot,
    createdBottle: Array.isArray(inserted) ? inserted[0] : inserted,
  };
};

const catchBottle = async (playerId) => {
  const safePlayerId = sanitizePlayerId(playerId);
  const preferredQuery =
    `?select=id,content,status,created_by,sea_owner_id,author_alias,created_at` +
    `&status=eq.active` +
    `&created_by=not.eq.${encodeURIComponent(safePlayerId)}` +
    `&order=created_at.asc` +
    `&limit=1`;
  const fallbackQuery =
    `?select=id,content,status,created_by,sea_owner_id,author_alias,created_at` +
    `&status=eq.active` +
    `&order=created_at.asc` +
    `&limit=1`;

  let available = (await requestSupabase("drift_bottles", { query: preferredQuery })) || [];
  if (!available.length) {
    available = (await requestSupabase("drift_bottles", { query: fallbackQuery })) || [];
  }

  const targetBottle = available[0];
  if (!targetBottle) {
    return {
      ok: true,
      playerId: safePlayerId,
      caughtBottle: null,
      playerNotes: await getPlayerNotes(safePlayerId),
    };
  }

  const caughtAt = new Date().toISOString();
  await requestSupabase(
    "drift_bottles",
    {
      method: "PATCH",
      query: `?id=eq.${encodeURIComponent(targetBottle.id)}`,
      body: {
        status: "caught",
      },
      prefer: "return=minimal",
    }
  );

  const noteBody = {
    user_id: safePlayerId,
    bottle_id: targetBottle.id,
    content: targetBottle.content,
    caught_at: caughtAt,
    created_by: targetBottle.created_by || "",
    sea_owner_id: targetBottle.sea_owner_id || "",
    author_alias: targetBottle.author_alias || "匿名钓手",
  };

  await requestSupabase("player_notes", {
    method: "POST",
    body: noteBody,
    prefer: "resolution=merge-duplicates,return=representation",
  });

  return {
    ok: true,
    playerId: safePlayerId,
    caughtBottle: {
      bottleId: targetBottle.id,
      content: targetBottle.content,
      caughtAt,
      authorAlias: targetBottle.author_alias || "匿名钓手",
      createdBy: targetBottle.created_by || "",
      seaOwnerId: targetBottle.sea_owner_id || "",
    },
    playerNotes: await getPlayerNotes(safePlayerId),
    seaPool: await getSeaPool(),
  };
};

module.exports = async (req, res) => {
  setCors(res);
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (!hasSupabaseConfig()) {
    sendJson(res, 500, {
      ok: false,
      error: "Supabase env is missing. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY or SUPABASE_ANON_KEY.",
    });
    return;
  }

  try {
    if (req.method === "GET") {
      const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
      const playerId = sanitizePlayerId(url.searchParams.get("playerId"));
      sendJson(res, 200, await getSnapshot(playerId));
      return;
    }

    if (req.method === "POST") {
      const payload = await readJsonBody(req);
      const action = String(payload?.action || "send");
      const playerId = sanitizePlayerId(payload?.playerId);

      if (action === "catch") {
        sendJson(res, 200, await catchBottle(playerId));
        return;
      }

      if (action === "send") {
        const content = sanitizeBottleText(payload?.content, 160);
        if (!content) {
          sendJson(res, 400, { ok: false, error: "Bottle content is required" });
          return;
        }
        sendJson(
          res,
          200,
          await sendBottle({
            playerId,
            alias: payload?.alias,
            content,
          })
        );
        return;
      }

      sendJson(res, 400, { ok: false, error: "Unsupported drift bottle action" });
      return;
    }

    sendJson(res, 405, { ok: false, error: "Method not allowed" });
  } catch (error) {
    sendJson(res, 500, {
      ok: false,
      error: error instanceof Error ? error.message : "Unknown drift bottle error",
    });
  }
};
