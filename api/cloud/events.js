const { getSession, handleCloudEvent, sanitizeDeviceId, sanitizePlayerId, withStore } = require("../_lib/cloud-store");
const { readJsonBody, sendJson, setCors } = require("../_lib/http");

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

  try {
    const payload = await readJsonBody(req);
    const playerId = sanitizePlayerId(payload.playerId);
    const deviceId = sanitizeDeviceId(payload.deviceId);

    const update = await withStore((store) => {
      const session = getSession(store, playerId, deviceId);
      return handleCloudEvent(session, {
        ...payload,
        playerId,
        deviceId,
      });
    });

    sendJson(res, 200, update.result);
  } catch (error) {
    sendJson(res, 500, {
      ok: false,
      error: error instanceof Error ? error.message : "Unknown cloud event error",
    });
  }
};
