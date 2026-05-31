const { sendJson, setCors } = require("./_lib/http");

module.exports = async (req, res) => {
  setCors(res);
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  sendJson(res, 200, {
    ok: true,
    service: "fisherman-cloud-api",
    version: "0.4.0",
    now: new Date().toISOString(),
  });
};
