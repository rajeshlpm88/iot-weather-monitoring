#include "DHTesp.h"
#include <WiFi.h>
#include <HTTPClient.h>
#include <WiFiClientSecure.h>

// -------------------- SENSOR --------------------
const int DHT_PIN = 15;
DHTesp dhtSensor;

// -------------------- WIFI --------------------
const char* ssid = "Wokwi-GUEST";
const char* password = "";

// -------------------- CLOUD BACKEND --------------------
const char* serverUrl = "  https://Replace Here with Clouflare Tunnel URL.com/api/weather";

void setup() {
  Serial.begin(115200);

  // Initialize sensor
  dhtSensor.setup(DHT_PIN, DHTesp::DHT22);

  // Connect WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nWiFi Connected!");
}

void loop() {

  // Read sensor data
  TempAndHumidity data = dhtSensor.getTempAndHumidity();

  Serial.println("Temperature: " + String(data.temperature, 2) + " °C");
  Serial.println("Humidity: " + String(data.humidity, 1) + " %");

  // Send only if WiFi is connected
  if (WiFi.status() == WL_CONNECTED) {

    WiFiClientSecure client;
    client.setInsecure();  // IMPORTANT for HTTPS (Cloudflare/ngrok)

    HTTPClient http;

    http.begin(client, serverUrl);
    http.addHeader("Content-Type", "application/json");

    // JSON payload
    String json = "{";
    json += "\"temperature\":";
    json += String(data.temperature);
    json += ",\"humidity\":";
    json += String(data.humidity);
    json += "}";

    int responseCode = http.POST(json);

    // Debug output
    if (responseCode > 0) {
      Serial.print("Data sent successfully. HTTP Code: ");
      Serial.println(responseCode);
    } else {
      Serial.print("Error sending data. Code: ");
      Serial.println(responseCode);
    }

    http.end();
  }

  Serial.println("--------------------");
  delay(5000);  // send every 5 seconds
}