import { WebSocketServer } from "ws";

const PORT = Number(process.env.PORT || 8787);
const sessions = new Map();

const createSessionKey = (playerId, deviceId) => `${playerId}::${deviceId}`;

const getSession = (playerId, deviceId) => {
  const key = createSessionKey(playerId, deviceId);
  if (!sessions.has(key)) {
    sessions.set(key, {
      key,
      playerId,
      deviceId,
      mobileClients: new Set(),
      deviceClients: new Set(),
      lastPlayerState: null,
      pendingCatchEvents: [],
      lastDeviceShadow: null,
    });
  }
  return sessions.get(key);
};

const sendJson = (socket, payload) => {
  if (socket.readyState !== socket.OPEN) {
    return;
  }
  socket.send(JSON.stringify(payload));
};

const broadcast = (clients, payload) => {
  clients.forEach((socket) => sendJson(socket, payload));
};

const removeFromAllSessions = (socket) => {
  for (const session of sessions.values()) {
    session.mobileClients.delete(socket);
    session.deviceClients.delete(socket);
  }
};

const attachSocketToSession = (socket, role, session) => {
  removeFromAllSessions(socket);
  if (role === "mobile") {
    session.mobileClients.add(socket);
  } else {
    session.deviceClients.add(socket);
  }
  socket.sessionKey = session.key;
  socket.sessionRole = role;
};

const relayPendingCatchEvents = (session) => {
  if (!session.pendingCatchEvents.length) {
    return;
  }

  const pending = [...session.pendingCatchEvents];
  pending.forEach((event) => broadcast(session.mobileClients, event));
};

const createDeviceShadow = (session) => ({
  type: "device_shadow",
  playerId: session.playerId,
  deviceId: session.deviceId,
  pendingCatches: session.pendingCatchEvents,
  serverSyncedAt: new Date().toISOString(),
});

const server = new WebSocketServer({ port: PORT });

server.on("connection", (socket) => {
  socket.sessionKey = null;
  socket.sessionRole = null;

  socket.on("message", (raw) => {
    let payload = null;
    try {
      payload = JSON.parse(String(raw));
    } catch (_error) {
      sendJson(socket, { type: "server_error", message: "Invalid JSON payload" });
      return;
    }

    const playerId = payload.playerId || "player-demo-001";
    const deviceId = payload.deviceId || "esp32c3-demo-001";
    const session = getSession(playerId, deviceId);

    if (payload.type === "mobile_bind") {
      attachSocketToSession(socket, "mobile", session);
      sendJson(socket, {
        type: "sync_ack",
        playerId,
        deviceId,
        serverMessage: "Mobile bound to mock cloud session.",
      });

      if (session.lastPlayerState) {
        sendJson(socket, {
          type: "cloud_state_sync",
          playerId,
          deviceId,
          reason: "server_restore",
          playerState: session.lastPlayerState,
        });
      }

      if (session.lastDeviceShadow) {
        sendJson(socket, session.lastDeviceShadow);
      }

      relayPendingCatchEvents(session);
      return;
    }

    if (payload.type === "device_online" || payload.type === "device_hello") {
      attachSocketToSession(socket, "device", session);
      session.lastDeviceShadow = createDeviceShadow(session);

      broadcast(session.mobileClients, payload);
      sendJson(socket, {
        type: "sync_ack",
        playerId,
        deviceId,
        serverMessage: "Device bound to mock cloud session.",
      });

      if (session.lastPlayerState) {
        sendJson(socket, {
          type: "cloud_state_sync",
          playerId,
          deviceId,
          reason: "server_restore",
          playerState: session.lastPlayerState,
        });
      }
      return;
    }

    if (payload.type === "cloud_state_sync") {
      session.lastPlayerState = payload.playerState ?? null;
      broadcast(session.deviceClients, payload);
      broadcast(session.mobileClients, {
        type: "sync_ack",
        playerId,
        deviceId,
        serverMessage: "State persisted in mock cloud.",
      });
      return;
    }

    if (payload.type === "device_catch_event" || payload.type === "button_pressed" || payload.type === "catch_request") {
      session.pendingCatchEvents.push(payload);
      session.lastDeviceShadow = createDeviceShadow(session);
      broadcast(session.mobileClients, payload);
      return;
    }

    if (payload.type === "catch_resolved") {
      session.pendingCatchEvents = session.pendingCatchEvents.filter((item) => item.requestId !== payload.requestId);
      session.lastDeviceShadow = createDeviceShadow(session);
      broadcast(session.deviceClients, payload);
      broadcast(session.mobileClients, {
        type: "sync_ack",
        playerId,
        deviceId,
        serverMessage: `Catch ${payload.requestId} resolved.`,
      });
      return;
    }

    if (payload.type === "sync_request") {
      if (session.lastPlayerState) {
        sendJson(socket, {
          type: "cloud_state_sync",
          playerId,
          deviceId,
          reason: "sync_request",
          playerState: session.lastPlayerState,
        });
      } else {
        sendJson(socket, {
          type: "sync_ack",
          playerId,
          deviceId,
          serverMessage: "No player state stored yet.",
        });
      }
      return;
    }

    if (payload.type === "device_shadow") {
      session.lastDeviceShadow = payload;
      broadcast(session.mobileClients, payload);
      return;
    }

    sendJson(socket, {
      type: "sync_ack",
      playerId,
      deviceId,
      serverMessage: `Mock cloud ignored unsupported event: ${payload.type}`,
    });
  });

  socket.on("close", () => {
    removeFromAllSessions(socket);
  });
});

console.log(`Fisherman mock cloud server listening on ws://127.0.0.1:${PORT}`);
