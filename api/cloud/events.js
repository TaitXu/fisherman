const { sanitizeDeviceId, sanitizePlayerId } = require("../_lib/cloud-store");
const { readJsonBody, sendJson, setCors } = require("../_lib/http");
const { handleCloudEventWithSupabase, hasSupabaseCloudConfig } = require("../_lib/supabase-cloud");

module.exports = async (req, res) => {
  setCors(res);
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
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
    const payload = await readJsonBody(req);
    const playerId = sanitizePlayerId(payload.playerId);
    const deviceId = sanitizeDeviceId(payload.deviceId);
    const result = await handleCloudEventWithSupabase({
      ...payload,
      playerId,
      deviceId,
    });
    sendJson(res, 200, result);
  } catch (error) {
    sendJson(res, 500, {
      ok: false,
      error: error instanceof Error ? error.message : "Unknown cloud event error",
    });
  }
};
