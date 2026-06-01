const { sanitizeDeviceId, sanitizePlayerId } = require("../_lib/cloud-store");
const { sendJson, setCors } = require("../_lib/http");
const { getCloudSessionSnapshotWithSupabase, hasSupabaseCloudConfig } = require("../_lib/supabase-cloud");

module.exports = async (req, res) => {
  setCors(res);
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "GET") {
    sendJson(res, 405, { ok: false, error: "Method not allowed" });
    return;
  }

  if (!hasSupabaseCloudConfig()) {
    sendJson(res, 500, {
      ok: false,
      error: "Supabase cloud env is missing. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY or SUPABASE_ANON_KEY.",
    });
    return;
  }

  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const playerId = sanitizePlayerId(url.searchParams.get("playerId"));
    const deviceId = sanitizeDeviceId(url.searchParams.get("deviceId"));
    const afterEventId = Number(url.searchParams.get("afterEventId") || "0");
    const snapshot = await getCloudSessionSnapshotWithSupabase({
      playerId,
      deviceId,
      afterEventId: Number.isFinite(afterEventId) ? afterEventId : 0,
    });
    sendJson(res, 200, snapshot);
  } catch (error) {
    sendJson(res, 500, {
      ok: false,
      error: error instanceof Error ? error.message : "Unknown session error",
    });
  }
};
