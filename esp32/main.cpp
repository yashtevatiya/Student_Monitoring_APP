// ESP32 Student Monitoring Board Code
// Features: RFID scan, Servo control, HTTP POST to backend, SIM800/Cellular support

#include <WiFi.h>
#include <HTTPClient.h>
#include <MFRC522.h>
#include <Servo.h>

#define SS_PIN  5
#define RST_PIN 22
#define SERVO_PIN 18

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* backendUrl = "http://YOUR_BACKEND_IP:5000/api/rfid/event";

MFRC522 mfrc522(SS_PIN, RST_PIN);
Servo gateServo;

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("WiFi connected");
  SPI.begin();
  mfrc522.PCD_Init();
  gateServo.attach(SERVO_PIN);
  gateServo.write(0); // Gate closed
}

void loop() {
  if (!mfrc522.PICC_IsNewCardPresent() || !mfrc522.PICC_ReadCardSerial()) {
    delay(100);
    return;
  }
  String rfidTag = "";
  for (byte i = 0; i < mfrc522.uid.size; i++) {
    rfidTag += String(mfrc522.uid.uidByte[i], HEX);
  }
  Serial.println("RFID Tag: " + rfidTag);

  // Open gate
  gateServo.write(90); // Gate open
  delay(2000);
  gateServo.write(0); // Gate closed

  // Send event to backend
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(backendUrl);
    http.addHeader("Content-Type", "application/json");
    String payload = "{\"studentId\": \"" + rfidTag + "\", \"eventType\": \"bus-entry\", \"timestamp\": \"" + String(millis()) + "\"}";
    int httpResponseCode = http.POST(payload);
    Serial.print("HTTP Response: ");
    Serial.println(httpResponseCode);
    http.end();
  }
  delay(3000);
}

// Note: Replace WiFi credentials and backendUrl with your actual values.
// For SIM800 cellular, use AT commands to send HTTP POST instead of WiFi.
