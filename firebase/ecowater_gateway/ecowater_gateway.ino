/*
  EcoWater - Gateway ESP32 (menerima paket LoRa dari node reservoir, mengirim ke Firebase)

  Alur:  Node reservoir --LoRa 433 MHz--> modul E220 di gateway --UART--> ESP32 --WiFi--> Firebase RTDB

  Papan      : ESP32-C3 (juga jalan di ESP32 biasa; sesuaikan pin)
  Library    : ArduinoJson v7 (Library Manager). Lainnya bawaan core ESP32 (WiFi, HTTPClient, Preferences).
  Autentikasi: Firebase Authentication email/sandi (akun perangkat), lewat REST API.
               Token otomatis diperbarui; tidak memakai library Firebase pihak ketiga.

  FORMAT PAKET dari node (satu baris teks, diakhiri \n), contoh:
      8640,101.8,987654,3920
      seq , jarak_cm , pulsa_kumulatif , baterai_mV
    seq             nomor urut paket, naik 1 tiap kirim (dipakai menghitung PDR)
    jarak_cm        median 5 bacaan JSN-SR04T (jarak sensor ke permukaan air)
    pulsa_kumulatif jumlah pulsa meter air sejak node menyala (1 pulsa = 1 liter)
    baterai_mV      tegangan baterai dalam milivolt

  STRUKTUR DATA yang ditulis (sama dengan ecowater-sample-data.json):
    /ecowater/live                      <- bacaan terbaru (PUT, ditimpa tiap paket)
    /ecowater/readings/<id>             <- riwayat (POST, opsional: SAVE_HISTORY)
    /ecowater/data/link/*/value         <- paket terkirim/diterima, PDR, RSSI, tegangan baterai
    /ecowater/data/kpi/pdr/value        <- PDR untuk kartu "Paket LoRa sampai"
  Data agregat lain (blok waktu, hari biasa vs Jumat, MNF, hasil uji) bukan tugas gateway;
  isi dari skrip agregasi atau langsung di Firebase Console.
*/

#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <Preferences.h>
#include <time.h>

// ===================================================================
//  KONFIGURASI  (edit bagian ini saja)
// ===================================================================
// --- WiFi kampus ---
const char* WIFI_SSID     = "ISI_NAMA_WIFI";
const char* WIFI_PASSWORD = "ISI_SANDI_WIFI";

// --- Firebase: nilai yang sama dengan di index.html ---
const char* FB_API_KEY = "ISI_API_KEY";                                   // Project settings > Web API Key
const char* FB_DB_URL  = "https://ISI_NAMA_PROYEK-default-rtdb.asia-southeast1.firebasedatabase.app"; // tanpa "/" di akhir
const char* DB_ROOT    = "/ecowater";                                     // sama dengan basePath di dashboard

// --- Akun perangkat (Authentication > Users > Add user, metode Email/Password) ---
// Salin UID akun ini ke /deviceAccounts/<UID> = true di Realtime Database (lihat README).
const char* FB_EMAIL    = "perangkat-reservoir@contoh.com";
const char* FB_PASSWORD = "ISI_SANDI_AKUN_PERANGKAT";

// --- Pin modul LoRa E220-400T22D (sesuaikan dengan rangkaian) ---
const int LORA_RX_PIN = 4;    // ESP32 RX  <- TXD modul E220
const int LORA_TX_PIN = 5;    // ESP32 TX  -> RXD modul E220
const int LORA_M0_PIN = 6;    // M0 dan M1 = LOW untuk mode normal
const int LORA_M1_PIN = 7;
const long LORA_BAUD  = 9600;
const bool E220_RSSI_BYTE = false;  // true bila "RSSI byte" diaktifkan di konfigurasi E220:
                                    // satu byte RSSI dikirim tepat setelah tiap paket

// --- Geometri reservoir (Bab 3 makalah) ---
const float HREF_CM   = 310.0f;   // jarak sensor ke dasar reservoir
const float H_OUT_CM  = 30.0f;    // tinggi pipa keluar dari dasar
const float A_EFF_M2  = 63.06f;   // luas efektif hasil kalibrasi
const float V_MAX_M3  = 160.0f;   // volume efektif maksimum
const float OVERFLOW_CM = 280.0f; // tinggi pipa pelimpah dari dasar
const float K_L_PER_PULSE = 1.0f; // konstanta meter: liter per pulsa

// --- Lain-lain ---
const bool SAVE_HISTORY = true;          // simpan tiap bacaan ke /readings (riwayat)
const long TZ_OFFSET_S  = 7 * 3600;      // WIB, untuk reset konsumsi harian pada tengah malam
const unsigned long MAX_GAP_FOR_INFLOW_MS = 15UL * 60UL * 1000UL; // abaikan debit mata air bila jeda paket lebih lama
// ===================================================================

WiFiClientSecure tls;
Preferences prefs;

String idToken, refreshToken;
unsigned long tokenExpiresAtMs = 0;

// --- status bacaan sebelumnya ---
bool haveLast = false;
unsigned long lastRxMs = 0;
uint32_t lastPulses = 0;
float lastDepthCm = 0;
float inflowLpm = -1;          // < 0 = belum ada estimasi
double cumTodayL = 0;
int lastYday = -1;

// --- statistik tautan (disimpan di NVS agar tahan restart) ---
uint32_t sentTotal = 0, recvTotal = 0;      // paket terkirim (dari seq) dan diterima
int32_t firstSeq = -1, lastSeq = -1;
uint32_t baseSent = 0;
double rssiSum = 0; uint32_t rssiN = 0; int rssiMin = 0;
float battMin = 99, battMax = 0;
uint8_t saveCounter = 0;

// ---------------------------------------------------------------
//  Firebase Authentication (REST)
// ---------------------------------------------------------------
bool signIn() {
  HTTPClient http;
  String url = String("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=") + FB_API_KEY;
  if (!http.begin(tls, url)) return false;
  http.addHeader("Content-Type", "application/json");
  JsonDocument req;
  req["email"] = FB_EMAIL;
  req["password"] = FB_PASSWORD;
  req["returnSecureToken"] = true;
  String body; serializeJson(req, body);
  int code = http.POST(body);
  if (code != 200) { Serial.printf("[auth] signIn gagal, HTTP %d: %s\n", code, http.getString().c_str()); http.end(); return false; }
  JsonDocument res;
  deserializeJson(res, http.getString());
  http.end();
  idToken = res["idToken"].as<String>();
  refreshToken = res["refreshToken"].as<String>();
  unsigned long ttl = res["expiresIn"].as<String>().toInt();   // detik (biasanya 3600)
  tokenExpiresAtMs = millis() + (ttl > 120 ? (ttl - 120) : 60) * 1000UL;
  Serial.println("[auth] login berhasil");
  return idToken.length() > 0;
}

bool refreshIdToken() {
  if (refreshToken.length() == 0) return signIn();
  HTTPClient http;
  String url = String("https://securetoken.googleapis.com/v1/token?key=") + FB_API_KEY;
  if (!http.begin(tls, url)) return false;
  http.addHeader("Content-Type", "application/x-www-form-urlencoded");
  int code = http.POST(String("grant_type=refresh_token&refresh_token=") + refreshToken);
  if (code != 200) { Serial.printf("[auth] refresh gagal, HTTP %d\n", code); http.end(); return signIn(); }
  JsonDocument res;
  deserializeJson(res, http.getString());
  http.end();
  idToken = res["id_token"].as<String>();
  refreshToken = res["refresh_token"].as<String>();
  unsigned long ttl = res["expires_in"].as<String>().toInt();
  tokenExpiresAtMs = millis() + (ttl > 120 ? (ttl - 120) : 60) * 1000UL;
  return idToken.length() > 0;
}

bool ensureToken() {
  if (idToken.length() == 0) return signIn();
  if ((long)(millis() - tokenExpiresAtMs) >= 0) return refreshIdToken();
  return true;
}

// Kirim ke Realtime Database lewat REST. method: "PUT", "POST", atau "PATCH".
int dbSend(const char* method, const String& path, const String& body) {
  if (!ensureToken()) return -1;
  for (int attempt = 0; attempt < 2; attempt++) {
    HTTPClient http;
    String url = String(FB_DB_URL) + path + ".json?auth=" + idToken;
    if (!http.begin(tls, url)) return -2;
    http.addHeader("Content-Type", "application/json");
    int code = http.sendRequest(method, body);
    if (code == 401) { http.end(); idToken = ""; if (!ensureToken()) return code; continue; }   // token kedaluwarsa: login ulang
    if (code < 200 || code >= 300) Serial.printf("[db] %s %s -> HTTP %d %s\n", method, path.c_str(), code, http.getString().c_str());
    http.end();
    return code;
  }
  return -3;
}

// ---------------------------------------------------------------
//  Paket LoRa
// ---------------------------------------------------------------
bool readPacket(String& line, int& rssiDbm) {
  static String buf;
  while (Serial1.available()) {
    char c = (char)Serial1.read();
    if (c == '\r') continue;
    if (c == '\n') {
      line = buf; buf = "";
      rssiDbm = 0;
      if (E220_RSSI_BYTE) {
        unsigned long t0 = millis();
        while (!Serial1.available() && millis() - t0 < 80) delay(1);
        if (Serial1.available()) rssiDbm = -(256 - (int)Serial1.read());   // datasheet E220: RSSI = -(256 - byte) dBm
      }
      return line.length() > 0;
    }
    if (buf.length() < 80) buf += c; else buf = "";   // buang sampah
  }
  return false;
}

void saveStats() {
  prefs.putUInt("recv", recvTotal);
  prefs.putUInt("baseSent", baseSent);
  prefs.putInt("firstSeq", firstSeq);
  prefs.putInt("lastSeq", lastSeq);
  prefs.putDouble("rssiSum", rssiSum);
  prefs.putUInt("rssiN", rssiN);
  prefs.putInt("rssiMin", rssiMin);
  prefs.putFloat("battMin", battMin);
  prefs.putFloat("battMax", battMax);
}

void loadStats() {
  recvTotal = prefs.getUInt("recv", 0);
  baseSent = prefs.getUInt("baseSent", 0);
  firstSeq = prefs.getInt("firstSeq", -1);
  lastSeq = prefs.getInt("lastSeq", -1);
  rssiSum = prefs.getDouble("rssiSum", 0);
  rssiN = prefs.getUInt("rssiN", 0);
  rssiMin = prefs.getInt("rssiMin", 0);
  battMin = prefs.getFloat("battMin", 99);
  battMax = prefs.getFloat("battMax", 0);
}

void handlePacket(const String& line, int rssiDbm) {
  long seq; float distCm; unsigned long pulses; float battMv;
  if (sscanf(line.c_str(), "%ld,%f,%lu,%f", &seq, &distCm, &pulses, &battMv) != 4) {
    Serial.printf("[lora] paket tidak dikenali: %s\n", line.c_str());
    return;
  }
  unsigned long nowMs = millis();
  float battV = battMv / 1000.0f;

  // ---- statistik tautan ----
  if (firstSeq < 0) { firstSeq = seq; }
  else if (seq < lastSeq) { baseSent += (lastSeq - firstSeq + 1); firstSeq = seq; }   // node restart: seq mulai lagi
  lastSeq = seq;
  sentTotal = baseSent + (uint32_t)(lastSeq - firstSeq + 1);
  recvTotal++;
  if (rssiDbm != 0) { rssiSum += rssiDbm; rssiN++; if (rssiMin == 0 || rssiDbm < rssiMin) rssiMin = rssiDbm; }
  if (battV < battMin) battMin = battV;
  if (battV > battMax) battMax = battV;
  float pdr = sentTotal ? 100.0f * recvTotal / sentTotal : 0;

  // ---- volume (persamaan 1 makalah) ----
  float depthCm = HREF_CM - distCm;
  float volM3 = A_EFF_M2 * (depthCm - H_OUT_CM) / 100.0f;
  if (volM3 < 0) volM3 = 0;
  if (volM3 > V_MAX_M3) volM3 = V_MAX_M3;
  float volPct = 100.0f * volM3 / V_MAX_M3;

  // ---- debit keluar dan estimasi debit mata air (persamaan 2 dan 3) ----
  float outflowLpm = 0;
  if (haveLast && pulses >= lastPulses && nowMs > lastRxMs) {
    float dtMin = (nowMs - lastRxMs) / 60000.0f;
    float dL = (pulses - lastPulses) * K_L_PER_PULSE;
    outflowLpm = dL / dtMin;
    cumTodayL += dL;
    // 1 m2 x 1 cm = 10 liter
    float inflowRaw = outflowLpm + A_EFF_M2 * 10.0f * (depthCm - lastDepthCm) / dtMin;
    bool overflowing = depthCm >= OVERFLOW_CM - 1.0f;           // saat meluap, debit masuk hanya batas bawah: dilewati
    if (!overflowing && inflowRaw >= 0 && (nowMs - lastRxMs) <= MAX_GAP_FOR_INFLOW_MS)
      inflowLpm = (inflowLpm < 0) ? inflowRaw : 0.8f * inflowLpm + 0.2f * inflowRaw;   // rata-rata bergerak sederhana
  }
  haveLast = true; lastRxMs = nowMs; lastPulses = pulses; lastDepthCm = depthCm;

  // ---- reset konsumsi harian tengah malam (butuh NTP) ----
  time_t t = time(nullptr);
  if (t > 1700000000) {
    time_t local = t + TZ_OFFSET_S; struct tm tmv; gmtime_r(&local, &tmv);
    if (lastYday != -1 && tmv.tm_yday != lastYday) cumTodayL = 0;
    lastYday = tmv.tm_yday;
  }

  // ---- /ecowater/live (PUT) ----
  JsonDocument live;
  live["ts"][".sv"] = "timestamp";          // waktu SERVER Firebase, tidak butuh jam di ESP32
  live["seq"] = seq;
  live["distance_cm"] = serialized(String(distCm, 1));
  live["level_cm"] = serialized(String(depthCm, 1));
  live["volume_m3"] = serialized(String(volM3, 1));
  live["volume_pct"] = serialized(String(volPct, 1));
  live["outflow_lpm"] = serialized(String(outflowLpm, 1));
  if (inflowLpm >= 0) live["inflow_lpm"] = serialized(String(inflowLpm, 1));
  live["cum_today_m3"] = serialized(String(cumTodayL / 1000.0, 2));
  live["battery_v"] = serialized(String(battV, 2));
  if (rssiDbm != 0) live["rssi_dbm"] = rssiDbm;
  String body; serializeJson(live, body);
  int code = dbSend("PUT", String(DB_ROOT) + "/live", body);
  Serial.printf("[db] live -> %d | vol %.1f m3 (%.1f%%) | keluar %.1f L/mnt | baterai %.2f V | PDR %.1f%%\n", code, volM3, volPct, outflowLpm, battV, pdr);

  // ---- riwayat ----
  if (SAVE_HISTORY) {
    JsonDocument h;
    h["ts"][".sv"] = "timestamp";
    h["distance_cm"] = serialized(String(distCm, 1));
    h["volume_m3"] = serialized(String(volM3, 1));
    h["outflow_lpm"] = serialized(String(outflowLpm, 1));
    h["pulses"] = pulses;
    h["battery_v"] = serialized(String(battV, 2));
    String hb; serializeJson(h, hb);
    dbSend("POST", String(DB_ROOT) + "/readings", hb);
  }

  // ---- statistik tautan (PATCH multi-path ke /data; kolom "dp" di data tetap utuh) ----
  JsonDocument d;
  d["link/sent/value"] = sentTotal;
  d["link/received/value"] = recvTotal;
  d["link/pdr/value"] = serialized(String(pdr, 1));
  d["kpi/pdr/value"] = serialized(String(pdr, 1));
  if (rssiN) d["link/rssi_mean/value"] = serialized(String(rssiSum / rssiN, 1));
  if (rssiMin != 0) d["link/rssi_min/value"] = rssiMin;
  d["link/batt_min/value"] = serialized(String(battMin, 2));
  d["link/batt_max/value"] = serialized(String(battMax, 2));
  String db; serializeJson(d, db);
  dbSend("PATCH", String(DB_ROOT) + "/data", db);

  if (++saveCounter >= 10) { saveCounter = 0; saveStats(); }
}

// ---------------------------------------------------------------
void connectWiFi() {
  if (WiFi.status() == WL_CONNECTED) return;
  Serial.printf("[wifi] menyambung ke %s", WIFI_SSID);
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  unsigned long t0 = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - t0 < 20000) { delay(500); Serial.print("."); }
  Serial.println(WiFi.status() == WL_CONNECTED ? " OK" : " gagal");
}

void setup() {
  Serial.begin(115200);
  delay(500);
  pinMode(LORA_M0_PIN, OUTPUT); pinMode(LORA_M1_PIN, OUTPUT);
  digitalWrite(LORA_M0_PIN, LOW); digitalWrite(LORA_M1_PIN, LOW);      // mode normal
  Serial1.begin(LORA_BAUD, SERIAL_8N1, LORA_RX_PIN, LORA_TX_PIN);

  prefs.begin("ecowater", false);
  loadStats();

  // Untuk produksi, ganti setInsecure() dengan sertifikat akar: tls.setCACert(ROOT_CA_PEM);
  tls.setInsecure();
  tls.setTimeout(10000);

  connectWiFi();
  configTime(TZ_OFFSET_S, 0, "pool.ntp.org", "time.google.com");
  if (WiFi.status() == WL_CONNECTED) signIn();
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) { connectWiFi(); delay(1000); return; }
  String line; int rssi = 0;
  if (readPacket(line, rssi)) handlePacket(line, rssi);
  delay(5);
}
