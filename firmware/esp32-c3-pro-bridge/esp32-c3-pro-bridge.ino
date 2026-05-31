#include <WiFi.h>
#include <WebSocketsClient.h>

namespace {
constexpr char kWifiSsid[] = "YOUR_WIFI_SSID";
constexpr char kWifiPassword[] = "YOUR_WIFI_PASSWORD";
constexpr char kCloudHost[] = "your-cloud-sync.example";
constexpr uint16_t kCloudPort = 443;
constexpr char kCloudPath[] = "/ws";
constexpr char kPlayerId[] = "player-demo-001";
constexpr char kDeviceId[] = "esp32c3-demo-001";
constexpr char kBoardModel[] = "ESP32-C3 Pro";
constexpr char kFirmwareVersion[] = "0.3.0";
constexpr uint8_t kBootButtonPin = 9;
constexpr uint32_t kDebounceMs = 180;
constexpr uint32_t kReconnectIntervalMs = 5000;
constexpr uint32_t kHeartbeatIntervalMs = 12000;

WebSocketsClient cloudSocket;
bool socketConnected = false;
bool lastButtonReading = HIGH;
bool buttonStableState = HIGH;
uint32_t lastDebounceAt = 0;
uint32_t lastReconnectAttemptAt = 0;
uint32_t lastHeartbeatAt = 0;
uint32_t catchCounter = 0;
String runtimeDeviceId;

String makeRequestId() {
  catchCounter += 1;
  return String(runtimeDeviceId) + "-" + String(catchCounter);
}

void logLine(const String &text) {
  Serial.println(text);
}

void sendJson(const String &payload) {
  if (!socketConnected) {
    logLine(String("[CLOUD] Skip send while disconnected: ") + payload);
    return;
  }
  cloudSocket.sendTXT(payload);
  logLine(String("[CLOUD] Sent: ") + payload);
}

void sendDeviceOnline() {
  String payload = String("{") +
                   "\"type\":\"device_online\"," +
                   "\"protocolVersion\":1," +
                   "\"playerId\":\"" + String(kPlayerId) + "\"," +
                   "\"deviceId\":\"" + String(kDeviceId) + "\"," +
                   "\"boardModel\":\"" + String(kBoardModel) + "\"," +
                   "\"firmwareVersion\":\"" + String(kFirmwareVersion) + "\"," +
                   "\"wifiConnected\":true" +
                   "}";
  sendJson(payload);
}

void sendBootCatchEvent() {
  String payload = String("{") +
                   "\"type\":\"device_catch_event\"," +
                   "\"protocolVersion\":1," +
                   "\"playerId\":\"" + String(kPlayerId) + "\"," +
                   "\"deviceId\":\"" + String(kDeviceId) + "\"," +
                   "\"requestId\":\"" + makeRequestId() + "\"," +
                   "\"action\":\"catch_fish\"," +
                   "\"trigger\":\"boot_button\"" +
                   "}";
  sendJson(payload);
}

void sendHeartbeat() {
  String payload = String("{") +
                   "\"type\":\"sync_request\"," +
                   "\"protocolVersion\":1," +
                   "\"playerId\":\"" + String(kPlayerId) + "\"," +
                   "\"deviceId\":\"" + String(kDeviceId) + "\"" +
                   "}";
  sendJson(payload);
}

void onSocketEvent(WStype_t type, uint8_t *payload, size_t length) {
  switch (type) {
    case WStype_DISCONNECTED:
      socketConnected = false;
      logLine("[CLOUD] Disconnected.");
      break;
    case WStype_CONNECTED:
      socketConnected = true;
      logLine("[CLOUD] Connected.");
      sendDeviceOnline();
      break;
    case WStype_TEXT: {
      String message(reinterpret_cast<char *>(payload), length);
      logLine(String("[CLOUD] Received: ") + message);
      break;
    }
    default:
      break;
  }
}

void ensureWifiConnected() {
  if (WiFi.status() == WL_CONNECTED) {
    return;
  }

  logLine(String("[WIFI] Connecting to ") + kWifiSsid + " ...");
  WiFi.mode(WIFI_STA);
  WiFi.begin(kWifiSsid, kWifiPassword);

  uint32_t startedAt = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - startedAt < 20000) {
    delay(300);
    Serial.print(".");
  }
  Serial.println();

  if (WiFi.status() == WL_CONNECTED) {
    logLine(String("[WIFI] Connected. IP: ") + WiFi.localIP().toString());
    return;
  }

  logLine("[WIFI] Connect timeout. Will retry.");
}

void ensureCloudConnected() {
  if (WiFi.status() != WL_CONNECTED) {
    return;
  }

  if (socketConnected) {
    return;
  }

  const uint32_t now = millis();
  if (now - lastReconnectAttemptAt < kReconnectIntervalMs) {
    return;
  }

  lastReconnectAttemptAt = now;
  logLine(String("[CLOUD] Connecting to wss://") + kCloudHost + kCloudPath);
  cloudSocket.beginSSL(kCloudHost, kCloudPort, kCloudPath);
  cloudSocket.onEvent(onSocketEvent);
  cloudSocket.setReconnectInterval(kReconnectIntervalMs);
}

void setupBootButton() {
  pinMode(kBootButtonPin, INPUT_PULLUP);
  lastButtonReading = digitalRead(kBootButtonPin);
  buttonStableState = lastButtonReading;
  lastDebounceAt = millis();
  logLine(String("[BUTTON] BOOT pin ready on GPIO ") + kBootButtonPin);
}

void processBootButton() {
  const bool reading = digitalRead(kBootButtonPin);
  const uint32_t now = millis();

  if (reading != lastButtonReading) {
    lastButtonReading = reading;
    lastDebounceAt = now;
  }

  if (now - lastDebounceAt < kDebounceMs) {
    return;
  }

  if (reading == buttonStableState) {
    return;
  }

  buttonStableState = reading;
  if (buttonStableState == LOW) {
    logLine("[BUTTON] BOOT pressed, simulate catch.");
    sendBootCatchEvent();
  }
}

void maybeHeartbeat() {
  const uint32_t now = millis();
  if (!socketConnected || now - lastHeartbeatAt < kHeartbeatIntervalMs) {
    return;
  }
  lastHeartbeatAt = now;
  sendHeartbeat();
}
}  // namespace

void setup() {
  Serial.begin(115200);
  delay(200);

  runtimeDeviceId = String(kDeviceId);
  logLine("=== Fisherman Cloud Bridge ===");
  logLine(String("[BOOT] Device ID: ") + runtimeDeviceId);

  setupBootButton();
  ensureWifiConnected();
  ensureCloudConnected();
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) {
    ensureWifiConnected();
  }

  ensureCloudConnected();
  cloudSocket.loop();
  processBootButton();
  maybeHeartbeat();
}
