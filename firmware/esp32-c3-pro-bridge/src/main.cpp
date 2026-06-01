#include <Arduino.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

namespace {
constexpr char kWifiSsid[] = "YOUR_WIFI_SSID";
constexpr char kWifiPassword[] = "YOUR_WIFI_PASSWORD";
constexpr char kCloudBaseUrl[] = "https://your-cloud-sync.example";
constexpr char kPlayerId[] = "player_1";
constexpr char kDeviceId[] = "esp32-s3-touch-001";
constexpr char kBoardModel[] = "ESP32-S3-Touch";
constexpr char kFirmwareVersion[] = "1.0.0";
constexpr uint8_t kBootButtonPin = 0;
constexpr uint32_t kDebounceMs = 180;
constexpr uint32_t kReconnectIntervalMs = 5000;
constexpr uint32_t kHeartbeatIntervalMs = 12000;
constexpr uint32_t kSessionPollIntervalMs = 3500;
constexpr size_t kJsonCapacity = 4096;

bool cloudOnline = false;
bool lastButtonReading = HIGH;
bool buttonStableState = HIGH;
uint32_t lastDebounceAt = 0;
uint32_t lastWifiAttemptAt = 0;
uint32_t lastHeartbeatAt = 0;
uint32_t lastSessionPollAt = 0;
uint32_t catchCounter = 0;
uint32_t lastHandledEventId = 0;
String runtimeDeviceId;

String makeRequestId() {
  catchCounter += 1;
  return runtimeDeviceId + "-" + String(catchCounter);
}

void logLine(const String &text) {
  Serial.println(text);
}

String eventsUrl() {
  return String(kCloudBaseUrl) + "/api/cloud/events";
}

String sessionUrl() {
  return String(kCloudBaseUrl) + "/api/cloud/session?playerId=" + kPlayerId +
         "&deviceId=" + runtimeDeviceId +
         "&afterEventId=" + String(lastHandledEventId);
}

bool postJson(const JsonDocument &doc, String *responseText = nullptr) {
  if (WiFi.status() != WL_CONNECTED) {
    logLine("[HTTP] Skip POST while WiFi is disconnected.");
    return false;
  }

  HTTPClient http;
  http.begin(eventsUrl());
  http.addHeader("Content-Type", "application/json");

  String body;
  serializeJson(doc, body);
  const int statusCode = http.POST(body);
  const String response = http.getString();
  http.end();

  logLine(String("[HTTP] POST ") + statusCode + " " + response);
  if (responseText) {
    *responseText = response;
  }
  return statusCode >= 200 && statusCode < 300;
}

bool getJson(const String &url, String *responseText) {
  if (WiFi.status() != WL_CONNECTED) {
    logLine("[HTTP] Skip GET while WiFi is disconnected.");
    return false;
  }

  HTTPClient http;
  http.begin(url);
  const int statusCode = http.GET();
  const String response = http.getString();
  http.end();

  logLine(String("[HTTP] GET ") + statusCode + " " + response);
  if (responseText) {
    *responseText = response;
  }
  return statusCode >= 200 && statusCode < 300;
}

void sendDeviceOnline() {
  JsonDocument doc;
  doc["type"] = "device_online";
  doc["protocolVersion"] = 1;
  doc["playerId"] = kPlayerId;
  doc["deviceId"] = runtimeDeviceId;
  doc["boardModel"] = kBoardModel;
  doc["firmwareVersion"] = kFirmwareVersion;
  doc["wifiConnected"] = true;
  cloudOnline = postJson(doc);
}

void sendBootCatchEvent() {
  JsonDocument doc;
  doc["type"] = "device_catch_event";
  doc["protocolVersion"] = 1;
  doc["playerId"] = kPlayerId;
  doc["deviceId"] = runtimeDeviceId;
  doc["requestId"] = makeRequestId();
  doc["action"] = "catch_fish";
  doc["trigger"] = "boot_button";
  cloudOnline = postJson(doc);
}

void sendHeartbeat() {
  JsonDocument doc;
  doc["type"] = "sync_request";
  doc["protocolVersion"] = 1;
  doc["playerId"] = kPlayerId;
  doc["deviceId"] = runtimeDeviceId;
  cloudOnline = postJson(doc);
}

void ensureWifiConnected() {
  if (WiFi.status() == WL_CONNECTED) {
    return;
  }

  const uint32_t now = millis();
  if (now - lastWifiAttemptAt < kReconnectIntervalMs) {
    return;
  }
  lastWifiAttemptAt = now;

  logLine(String("[WIFI] Connecting to ") + kWifiSsid + " ...");
  WiFi.mode(WIFI_STA);
  WiFi.begin(kWifiSsid, kWifiPassword);
}

void handleCloudEvent(const JsonVariantConst &payload) {
  const char *type = payload["type"] | "";
  if (strcmp(type, "sync_ack") == 0) {
    logLine(String("[CLOUD] Ack: ") + (payload["serverMessage"] | ""));
    return;
  }

  if (strcmp(type, "cloud_state_sync") == 0) {
    logLine("[CLOUD] Player state sync received.");
    return;
  }

  if (strcmp(type, "device_shadow") == 0) {
    logLine("[CLOUD] Device shadow received.");
    return;
  }
}

void pollSession() {
  String response;
  if (!getJson(sessionUrl(), &response)) {
    cloudOnline = false;
    return;
  }

  JsonDocument doc;
  DeserializationError error = deserializeJson(doc, response);
  if (error) {
    logLine(String("[JSON] Session parse failed: ") + error.c_str());
    return;
  }

  lastHandledEventId = doc["lastEventId"] | lastHandledEventId;
  JsonArrayConst newEvents = doc["newEvents"].as<JsonArrayConst>();
  for (JsonObjectConst event : newEvents) {
    lastHandledEventId = max(lastHandledEventId, event["eventId"] | 0U);
    handleCloudEvent(event["payload"]);
  }
  cloudOnline = true;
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
  if (WiFi.status() != WL_CONNECTED || now - lastHeartbeatAt < kHeartbeatIntervalMs) {
    return;
  }
  lastHeartbeatAt = now;
  sendHeartbeat();
}

void maybePollSession() {
  const uint32_t now = millis();
  if (WiFi.status() != WL_CONNECTED || now - lastSessionPollAt < kSessionPollIntervalMs) {
    return;
  }
  lastSessionPollAt = now;
  pollSession();
}
}  // namespace

void setup() {
  Serial.begin(115200);
  delay(200);

  runtimeDeviceId = String(kDeviceId);
  logLine("=== Fisherman HTTP Cloud Bridge ===");
  logLine(String("[BOOT] Device ID: ") + runtimeDeviceId);
  logLine(String("[BOOT] Board: ") + kBoardModel);

  setupBootButton();
  ensureWifiConnected();
}

void loop() {
  if (WiFi.status() == WL_CONNECTED && !cloudOnline) {
    sendDeviceOnline();
  } else if (WiFi.status() != WL_CONNECTED) {
    cloudOnline = false;
  }

  ensureWifiConnected();
  processBootButton();
  maybeHeartbeat();
  maybePollSession();
}
