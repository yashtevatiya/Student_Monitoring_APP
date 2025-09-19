// ESP32 + SIM800: RFID, GPS, Servo, GPRS (HTTP), SMS, Barcode Reader
// Features: RFID scan (bus/class entry/exit), GPS location, Servo control, HTTP POST to backend, SMS via SIM800, Barcode reader

#include <HardwareSerial.h>
#include <MFRC522.h>
#include <Servo.h>
#include <TinyGPS++.h>
#include <SoftwareSerial.h>
// Include barcode reader library if using a supported module
// #include <BarcodeReader.h>

#define SS_PIN  5
#define RST_PIN 22
#define SERVO_PIN 18
#define SIM800_TX 17
#define SIM800_RX 16
#define BARCODE_RX 21
#define BARCODE_TX 19

MFRC522 mfrc522(SS_PIN, RST_PIN);
Servo gateServo;
TinyGPSPlus gps;
HardwareSerial sim800(1);
SoftwareSerial barcodeSerial(BARCODE_RX, BARCODE_TX); // For barcode reader

const char* backendUrl = "http://YOUR_BACKEND_IP:5000/api/rfid/event";

void setup() {
  Serial.begin(115200);
  SPI.begin();
  mfrc522.PCD_Init();
  gateServo.attach(SERVO_PIN);
  gateServo.write(0); // Gate closed
  sim800.begin(9600, SERIAL_8N1, SIM800_RX, SIM800_TX);
  barcodeSerial.begin(9600);
  delay(1000);
  sendAT("AT");
  sendAT("AT+CSQ");
  sendAT("AT+CGATT=1");
  sendAT("AT+SAPBR=3,1,\"CONTYPE\",\"GPRS\"");
  sendAT("AT+SAPBR=3,1,\"APN\",\"internet\""); // Set APN
  sendAT("AT+SAPBR=1,1");
}

void loop() {
  // RFID Scan for bus/class entry/exit
  if (mfrc522.PICC_IsNewCardPresent() && mfrc522.PICC_ReadCardSerial()) {
    String rfidTag = "";
    for (byte i = 0; i < mfrc522.uid.size; i++) {
      rfidTag += String(mfrc522.uid.uidByte[i], HEX);
    }
    Serial.println("RFID Tag: " + rfidTag);

    // Determine event type (bus-entry, bus-exit, class-entry, class-exit)
    String eventType = getEventType();

    // Open gate for bus entry/exit
    if (eventType == "bus-entry" || eventType == "bus-exit") {
      gateServo.write(90); // Gate open
      delay(2000);
      gateServo.write(0); // Gate closed
    }

    // Get GPS location
    float lat = 0, lng = 0;
    unsigned long start = millis();
    while (millis() - start < 5000) {
      while (Serial.available()) {
        gps.encode(Serial.read());
      }
      if (gps.location.isValid()) {
        lat = gps.location.lat();
        lng = gps.location.lng();
        break;
      }
    }

    // Send event to backend via GPRS
    String payload = "{\\"studentId\\": \\\"" + rfidTag + "\\\", \\\"eventType\\\": \\\"" + eventType + "\\\", \\\"lat\\\": " + String(lat, 6) + ", \\\"lng\\\": " + String(lng, 6) + ", \\\"timestamp\\\": \\\"" + String(millis()) + "\\\"}";
    sendHTTPPost(backendUrl, payload);

    // Send SMS to parent
    sendSMS("+91XXXXXXXXXX", "Student " + rfidTag + " " + eventType + ". Location: " + String(lat, 6) + ", " + String(lng, 6));
  }

  // Barcode Reader for library management
  if (barcodeSerial.available()) {
    String barcode = "";
    while (barcodeSerial.available()) {
      char c = barcodeSerial.read();
      if (c == '\n' || c == '\r') break;
      barcode += c;
    }
    if (barcode.length() > 0) {
      Serial.println("Barcode: " + barcode);
      // Send barcode to backend
      String payload = "{\\"barcode\\": \\\"" + barcode + "\\\"}";
      sendHTTPPost("http://YOUR_BACKEND_IP:5000/api/library/scan", payload);
    }
  }
  delay(3000);
}

String getEventType() {
  // Implement logic to determine event type (bus/class entry/exit)
  // For demo, alternate between types
  static int state = 0;
  String types[4] = {"bus-entry", "bus-exit", "class-entry", "class-exit"};
  String type = types[state % 4];
  state++;
  return type;
}

void sendAT(const char* cmd) {
  sim800.println(cmd);
  delay(500);
  while (sim800.available()) Serial.write(sim800.read());
}

void sendHTTPPost(const char* url, String data) {
  sendAT("AT+HTTPINIT");
  sendAT("AT+HTTPPARA=\"CID\",1");
  sim800.print("AT+HTTPPARA=\"URL\",\"");
  sim800.print(url);
  sim800.println("\"");
  sendAT("AT+HTTPPARA=\"CONTENT\",\"application/json\"");
  sim800.print("AT+HTTPDATA=");
  sim800.print(data.length());
  sim800.println(",10000");
  delay(100);
  sim800.print(data);
  delay(10000);
  sendAT("AT+HTTPACTION=1");
  delay(5000);
  sendAT("AT+HTTPTERM");
}

void sendSMS(String number, String message) {
  sendAT("AT+CMGF=1");
  sim800.print("AT+CMGS=\"");
  sim800.print(number);
  sim800.println("\"");
  delay(100);
  sim800.print(message);
  sim800.write(26); // Ctrl+Z
  delay(5000);
}

// Note: Replace backendUrl and phone number with actual values.
// For barcode reader, use a compatible module and library.
// Extend getEventType() for real event detection (e.g., button, sensor, time).
