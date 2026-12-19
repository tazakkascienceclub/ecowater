/* =====================================================================
   Eco Water - menu Dashboard (pengganti charts.js)
   Menyediakan window.PageDashboard = { render(el), destroy() } untuk router app.js.
   Pengaturan Firebase ada di js/ecowater-config.js. File ini tidak perlu diedit.
   ===================================================================== */
(function () {
  'use strict';
  var MARKUP = "<div class='ew'><header class='ew-top' id='ew-ringkasan'><div class='ew-brand'><span class='ew-logo' aria-hidden='true'><svg viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 3.2C9 7 6.5 9.8 6.5 13.5a5.5 5.5 0 0 0 11 0C17.5 9.8 15 7 12 3.2Z'/><path d='M9.6 14.2a2.6 2.6 0 0 0 2.4 2'/></svg></span><div><h2 class='ew-title'>EcoWater</h2><span class='ew-org'>Pondok Modern Tazakka · Reservoir mata air</span></div></div><div class='ew-hero-r'><span class='ew-period'>1–30 Okt 2026</span><div class='ew-seg' role='group' aria-label='Mode data'><button type='button' data-mode='dummy' aria-pressed='false'>Dummy</button><button type='button' data-mode='asli' aria-pressed='false'>Asli</button></div></div></header><section class='ew-air' id='ew-air' aria-label='Kondisi reservoir saat ini'><div class='ew-laut' aria-hidden='true'><svg class='ew-ombak b' viewBox='0 0 1200 26' preserveAspectRatio='none'><path d='M0 26V13Q75 0 150 13Q225 26 300 13Q375 0 450 13Q525 26 600 13Q675 0 750 13Q825 26 900 13Q975 0 1050 13Q1125 26 1200 13V26Z'/></svg><svg class='ew-ombak' viewBox='0 0 1200 26' preserveAspectRatio='none'><path d='M0 26V13Q75 0 150 13Q225 26 300 13Q375 0 450 13Q525 26 600 13Q675 0 750 13Q825 26 900 13Q975 0 1050 13Q1125 26 1200 13V26Z'/></svg><div class='ew-gelembung'><i style='left:8%;width:9px;height:9px;animation-delay:-0.2s;animation-duration:4.4s'></i><i style='left:19%;width:14px;height:14px;animation-delay:-1.6s;animation-duration:5.2s'></i><i style='left:31%;width:7px;height:7px;animation-delay:-2.9s;animation-duration:3.8s'></i><i style='left:44%;width:11px;height:11px;animation-delay:-0.9s;animation-duration:4.8s'></i><i style='left:57%;width:16px;height:16px;animation-delay:-3.4s;animation-duration:5.6s'></i><i style='left:68%;width:8px;height:8px;animation-delay:-2.1s;animation-duration:4.1s'></i><i style='left:80%;width:12px;height:12px;animation-delay:-1.2s;animation-duration:5.0s'></i><i style='left:91%;width:8px;height:8px;animation-delay:-3.1s;animation-duration:4.3s'></i></div></div><div class='ew-garis' style='top:50%'><em>WARNING </em>50%</div><div class='ew-garis' style='top:75%'><em>CRITICAL </em>25%</div><div class='ew-status' id='ew-status' data-state='warn' role='status' aria-live='polite'><span class='ew-dot'></span><b id='ew-st-main'>Memuat…</b><span class='ew-st-sub' id='ew-st-sub'></span></div><div class='ew-besar'><div class='ew-angka'><span id='ew-pct'>—</span><small>%</small></div><div class='ew-ket'><b id='ew-level'></b><span id='ew-levelket'></span></div></div><div class='ew-angka3' id='ew-live'></div></section><div class='ew-chips' data-draw='chips'></div><section class='ew-kpis' id='ew-indikator' data-draw='kpis' aria-label='Indikator utama'></section><div class='ew-two'><section class='ew-card' id='ew-reservoir'><h2>Kondisi reservoir</h2><p class='ew-s'>Volume efektif · m³</p><div class='ew-chart' data-draw='tank' data-source='reservoir kpi'></div></section><section class='ew-card' id='ew-profil'><h2>Profil reservoir dan pasokan</h2><div class='ew-facts' data-draw='resfacts'></div></section></div><div class='ew-two'><section class='ew-card' id='ew-blok'><h2>Konsumsi per blok waktu</h2><p class='ew-s'>Hari biasa (Sab–Kam)</p><div class='ew-leg'><span><i style='background:linear-gradient(#217b78,#124a52)'></i>Rata-rata konsumsi (m³)</span><span><i class='ew-l'></i>P95, dasar kebutuhan pasokan</span></div><div class='ew-chart' data-draw='blocks' data-source='blocks'></div></section><section class='ew-card' id='ew-debit'><h2>Profil debit keluar</h2><p class='ew-s'>L/menit per blok waktu</p><div class='ew-leg'><span><i style='background:linear-gradient(#5db0a6,#124a52)'></i>Debit rata-rata blok</span><span><i style='background:var(--ew-orange)'></i>Batas dasar aliran malam (MNF)</span></div><div class='ew-chart' data-draw='flow' data-source='flowprofile mnf blocks'></div></section></div><section class='ew-card' id='ew-jumat'><div class='ew-head'><h2>Jumat vs hari biasa</h2><span class='ew-pill'>+<b data-draw='c' data-source='uplift'>—</b>% Jumat</span></div><div data-draw='friday'></div></section><div class='ew-two'><section class='ew-card' id='ew-sensor-level'><div class='ew-head'><div><h2>Akurasi sensor level</h2><p class='ew-s'>Sensor vs mistar manual</p></div><span class='ew-pill'>MAPE <b data-draw='c' data-source='levelmape'>—</b>%</span></div><div class='ew-wrap'><table class='ew-table' data-source='level_accuracy' data-row-key='no'><thead><tr><th data-field='no'>No.</th><th data-field='manual_cm'>Manual (cm)</th><th data-field='sensor_cm'>Sensor (cm)</th><th data-field='diff_cm'>Selisih (cm)</th><th data-field='error_pct'>Galat (%)</th></tr></thead><tbody data-draw='leveltb'></tbody></table></div></section><section class='ew-card' id='ew-sensor-meter'><h2>Akurasi meter air</h2><p class='ew-s'>Galat vs uji volumetrik</p><div class='ew-chart' data-draw='meter' data-source='meter_accuracy reservoir'></div></section></div><div class='ew-two'><section class='ew-card' id='ew-lora'><h2>Jaringan LoRa</h2><p class='ew-s'>Reservoir → kampus</p><div class='ew-chart' data-draw='pdr' data-source='link'></div><div class='ew-facts' data-draw='linkfacts' style='margin-top:10px'></div><p class='ew-sub'>Tegangan baterai selama pengujian</p><div class='ew-chart' data-draw='battery' data-source='link'></div></section><section class='ew-card' id='ew-energi'><div class='ew-head'><h2>Energi tenaga surya</h2><span class='ew-pill'>Panen <b data-draw='c' data-source='solarratio'>—</b>× beban</span></div><div data-draw='energy'></div><div class='ew-mini'><div><span class='l' data-draw='v' data-source='energy' data-field='label' data-where='key=storage'>—</span><b data-draw='v' data-source='energy' data-field='value' data-where='key=storage'>—</b><span class='ew-u' data-draw='v' data-source='energy' data-field='unit' data-where='key=storage'></span></div><div><span class='l' data-draw='v' data-source='energy' data-field='label' data-where='key=autonomy'>—</span><b data-draw='v' data-source='energy' data-field='value' data-where='key=autonomy'>—</b><span class='ew-u' data-draw='v' data-source='energy' data-field='unit' data-where='key=autonomy'></span></div></div><p class='ew-sub'>Komposisi konsumsi arus node</p><div data-draw='mah'></div></section></div><div class='ew-two'><section class='ew-card' id='ew-notifikasi'><h2>Level notifikasi</h2><p class='ew-s'>Aturan dan jumlah kejadian · Okt 2026</p><div data-draw='alerts'></div></section><section class='ew-card' id='ew-kejadian'><h2>Log kejadian</h2><p class='ew-s'>Oktober 2026</p><div data-draw='events'></div></section></div><section class='ew-card' id='ew-kebocoran'><h2>Aliran malam minimum (MNF)</h2><p class='ew-s'>L/menit · pukul 00:00–03:00</p><div class='ew-chart' data-draw='mnf' data-source='mnf'></div></section><p class='ew-foot'>Sumber: makalah EcoWater · KMI Pondok Modern Tazakka · 1–30 Okt 2026</p></div>";
  var DUMMY_DATA = {"data":{"kpi":{"mean_daily":{"order":1,"label":"Rata-rata konsumsi harian","value":120.5,"dp":1,"unit":"m³/hari","note":"SD 26,9 m³ · 1–30 Okt 2026","tone":"blue"},"regular_day":{"order":2,"label":"Hari biasa (Sab–Kam)","value":108.7,"dp":1,"unit":"m³/hari","note":"72 L per orang per hari","tone":"blue"},"friday":{"order":3,"label":"Hari Jumat","value":179.6,"dp":1,"unit":"m³/hari","note":"120 L per orang per hari","tone":"orange"},"inflow":{"order":4,"label":"Debit mata air","value":117.4,"dp":1,"unit":"L/min","note":"Rata-rata · rentang 84,7–136,7 L/min","tone":"teal"},"min_volume":{"order":5,"label":"Volume terendah","value":68.0,"dp":1,"unit":"m³","note":"Jumat 23 Okt, 17:25 · 42,5% volume efektif","tone":"amber"},"pdr":{"order":6,"label":"Paket LoRa sampai","value":95.0,"dp":1,"unit":"%","note":"8.208 dari 8.640 paket · 30 hari","tone":"teal"},"mnf":{"order":7,"label":"Aliran malam (MNF)","value":16.0,"dp":1,"unit":"L/min","note":"Pukul 00:00–03:00 · tanpa indikasi bocor","tone":"blue"}},"reservoir":{"usable":{"order":1,"label":"Volume efektif maksimum","value":160,"dp":0,"unit":"m³"},"nominal":{"order":2,"label":"Kapasitas nominal","value":192,"dp":0,"unit":"m³"},"area_design":{"order":3,"label":"Luas permukaan (desain)","value":64,"dp":0,"unit":"m²"},"area_eff":{"order":4,"label":"Luas efektif (hasil kalibrasi)","value":63.06,"dp":2,"unit":"m²"},"reserve":{"order":5,"label":"Cadangan darurat","value":30,"dp":0,"unit":"m³"},"warn":{"order":6,"label":"Ambang WARNING (50%)","value":80,"dp":0,"unit":"m³"},"crit":{"order":7,"label":"Ambang CRITICAL (25%)","value":40,"dp":0,"unit":"m³"},"distance":{"order":8,"label":"Jarak reservoir ke kampus","value":250,"dp":0,"unit":"m"},"head":{"order":9,"label":"Beda tinggi (aliran gravitasi)","value":15,"dp":0,"unit":"m"},"people":{"order":10,"label":"Penghuni pondok","value":1500,"dp":0,"unit":"orang"},"pump":{"order":11,"label":"Pompa diesel cadangan","value":500,"dp":0,"unit":"L/min"},"fill":{"order":12,"label":"Waktu isi dari kosong","value":5.3,"dp":1,"unit":"jam"},"meter_spec":{"order":13,"label":"Akurasi meter (spesifikasi)","value":2,"dp":0,"unit":"%"},"plan_low":{"order":14,"label":"Acuan pesantren (bawah)","value":95,"dp":0,"unit":"L/orang/hari"},"plan_high":{"order":15,"label":"Acuan pesantren (atas)","value":120,"dp":0,"unit":"L/orang/hari"}},"energy":{"load":{"order":1,"label":"Beban desain (dengan margin 2×)","value":3.7,"dp":1,"unit":"Wh/hari","note":"Interval lapor 5 menit"},"solar":{"order":2,"label":"Panen panel surya","value":10.8,"dp":1,"unit":"Wh/hari","note":"6 Wp · 3 jam matahari puncak · efisiensi 60%"},"storage":{"order":3,"label":"Kapasitas baterai","value":18.5,"dp":1,"unit":"Wh","note":"2 sel 18650 paralel"},"autonomy":{"order":4,"label":"Otonomi tanpa matahari","value":5,"dp":0,"unit":"hari","note":"Secara teori (±4 hari pada DoD 80%)"}},"link":{"sent":{"order":1,"label":"Paket terkirim","value":8640,"dp":0,"unit":"paket"},"received":{"order":2,"label":"Paket diterima","value":8208,"dp":0,"unit":"paket"},"pdr":{"order":3,"label":"Packet delivery ratio","value":95.0,"dp":1,"unit":"%"},"rssi_mean":{"order":4,"label":"RSSI rata-rata","value":-111.5,"dp":1,"unit":"dBm"},"rssi_min":{"order":5,"label":"RSSI terendah","value":-119,"dp":0,"unit":"dBm"},"batt_min":{"order":6,"label":"Tegangan baterai terendah","value":3.56,"dp":2,"unit":"V"},"batt_max":{"order":7,"label":"Tegangan baterai tertinggi","value":4.13,"dp":2,"unit":"V"},"batt_fault":{"order":8,"label":"Batas NODE FAULT","value":3.4,"dp":1,"unit":"V"}},"mnf":{"baseline":{"order":1,"label":"Rerata dasar","value":16.0,"dp":1,"unit":"L/min"},"sd":{"order":2,"label":"Simpangan baku (σ)","value":0.7,"dp":1,"unit":"L/min"},"peak":{"order":3,"label":"MNF tertinggi teramati","value":17.2,"dp":1,"unit":"L/min"},"threshold":{"order":4,"label":"Ambang kebocoran (rerata + 3σ)","value":18.1,"dp":1,"unit":"L/min"}},"blocks":{"B1":{"order":1,"block":"B1","time":"03:30–07:00","activity":"Bangun, wudhu, mandi, subuh, cuci, sarapan","hours":3.5,"mean_m3":47.7,"sd_m3":1.0,"share_pct":43.8,"p95_m3":49.2,"dp":1},"B2":{"order":2,"block":"B2","time":"07:00–11:30","activity":"Kelas dan kebersihan","hours":4.5,"mean_m3":16.3,"sd_m3":0.6,"share_pct":15.0,"p95_m3":17.3,"dp":1},"B3":{"order":3,"block":"B3","time":"11:30–15:00","activity":"Zuhur, makan siang, kelas","hours":3.5,"mean_m3":10.9,"sd_m3":0.4,"share_pct":10.0,"p95_m3":11.5,"dp":1},"B4":{"order":4,"block":"B4","time":"15:00–17:30","activity":"Ashar, mandi, cuci","hours":2.5,"mean_m3":18.9,"sd_m3":0.7,"share_pct":17.4,"p95_m3":19.8,"dp":1},"B5":{"order":5,"block":"B5","time":"17:30–19:30","activity":"Maghrib, Isya, makan malam","hours":2.0,"mean_m3":4.7,"sd_m3":0.3,"share_pct":4.3,"p95_m3":5.1,"dp":1},"B6":{"order":6,"block":"B6","time":"19:30–21:30","activity":"Belajar malam","hours":2.0,"mean_m3":3.5,"sd_m3":0.2,"share_pct":3.2,"p95_m3":3.9,"dp":1},"B7":{"order":7,"block":"B7","time":"21:30–03:30","activity":"Istirahat (jendela aliran malam 00:00–03:00)","hours":6.0,"mean_m3":6.9,"sd_m3":0.4,"share_pct":6.3,"p95_m3":7.7,"dp":1}},"friday":{"daily":{"order":1,"label":"Total harian","unit":"m³","regular":108.7,"friday":179.6,"dp":1},"b1_b3":{"order":2,"label":"Pagi–siang (B1–B3)","unit":"m³","regular":74.9,"friday":140.0,"dp":1},"per_person":{"order":3,"label":"Per orang","unit":"L/hari","regular":72,"friday":120,"dp":0}},"level_accuracy":{"1":{"order":1,"no":1,"manual_cm":50.0,"sensor_cm":50.8,"diff_cm":0.8,"error_pct":1.6,"dp":1,"dp_error_pct":2},"2":{"order":2,"no":2,"manual_cm":100.0,"sensor_cm":98.7,"diff_cm":1.3,"error_pct":1.3,"dp":1,"dp_error_pct":2},"3":{"order":3,"no":3,"manual_cm":150.0,"sensor_cm":151.2,"diff_cm":1.2,"error_pct":0.8,"dp":1,"dp_error_pct":2},"4":{"order":4,"no":4,"manual_cm":200.0,"sensor_cm":202.1,"diff_cm":2.1,"error_pct":1.05,"dp":1,"dp_error_pct":2},"5":{"order":5,"no":5,"manual_cm":250.0,"sensor_cm":248.5,"diff_cm":1.5,"error_pct":0.6,"dp":1,"dp_error_pct":2}},"meter_accuracy":{"low":{"order":1,"condition":"Rendah","flow_lpm":50,"vref_l":1000,"vmeter_l":972,"error_pct":-2.8,"dp":0,"dp_error_pct":1},"mid":{"order":2,"condition":"Sedang","flow_lpm":200,"vref_l":1000,"vmeter_l":988,"error_pct":-1.2,"dp":0,"dp_error_pct":1},"high":{"order":3,"condition":"Tinggi","flow_lpm":500,"vref_l":1000,"vmeter_l":1010,"error_pct":1.0,"dp":0,"dp_error_pct":1}},"energy_budget":{"active":{"order":1,"condition":"Aktif (kirim data)","current_ma":200,"hours":0.16,"mah":32.0,"dp":0,"dp_hours":2,"dp_mah":1},"sleep":{"order":2,"condition":"Tidur ringan (papan + sensor + converter)","current_ma":14,"hours":23.84,"mah":333.8,"dp":0,"dp_hours":2,"dp_mah":1}},"alerts":{"normal":{"order":1,"status":"NORMAL","condition":"V ≥ 50% dan Te ≥ 6 jam","action":"Tidak ada tindakan"},"warning":{"order":2,"status":"WARNING","condition":"25% ≤ V < 50% (40–80 m³), atau 2 jam ≤ Te < 6 jam, atau ada defisit di blok berikutnya","action":"Siapkan pompa diesel","count":3},"critical":{"order":3,"status":"CRITICAL","condition":"V < 25% (< 40 m³) atau Te < 2 jam","action":"Nyalakan pompa diesel","count":0},"suspected_leak":{"order":4,"status":"SUSPECTED LEAK","condition":"MNF > rerata dasar + 3σ selama 3 malam","action":"Periksa pipa dan keran","count":0},"node_fault":{"order":5,"status":"NODE FAULT","condition":"Tidak ada paket > 15 menit atau baterai < 3.4 V","action":"Periksa node di lokasi","count":1}},"events":{"2026-10-17_node_fault":{"order":1,"date":"2026-10-17","status":"NODE FAULT","detail":"Tidak ada paket selama 20 menit (11:50–12:10); baterai tidak pernah di bawah batas"},"2026-10-23_warning":{"order":2,"date":"2026-10-23","status":"WARNING","detail":"Pemakaian Jumat menekan volume di bawah 50% (terendah 68.0 m³ pukul 17:25)"},"2026-10-24_warning":{"order":3,"date":"2026-10-24","status":"WARNING","detail":"Volume turun di bawah 50% setelah pemakaian Jumat"},"2026-10-30_warning":{"order":4,"date":"2026-10-30","status":"WARNING","detail":"Volume turun di bawah 50% setelah pemakaian Jumat"}}},"live":{"ts":1797299700000,"seq":8640,"distance_cm":101.8,"level_cm":208.2,"volume_m3":112.4,"volume_pct":70.3,"outflow_lpm":21,"inflow_lpm":117.4,"cum_today_m3":38.6,"battery_v":3.92,"rssi_dbm":-111}};
  var DEFAULTS = {
    firebase: {}, basePath: 'ecowater', defaultMode: 'dummy', allowModeSwitch: true,
    offlineAfterMinutes: 15, timeZone: 'Asia/Jakarta', timeZoneLabel: 'WIB', dummyTickSeconds: 5,
    d3Url: 'js/vendor/d3.min.js'
  };
  var user = window.ECOWATER_CONFIG || {}, CFG = {};
  Object.keys(DEFAULTS).forEach(function (k) { CFG[k] = user[k] !== undefined ? user[k] : DEFAULTS[k]; });

  var d3Promise = null;
  function loadD3() {
    if (window.d3) return Promise.resolve(true);
    if (d3Promise) return d3Promise;
    d3Promise = new Promise(function (ok) {
      var s = document.createElement('script');
      s.src = CFG.d3Url; s.async = true;
      s.onload = function () { ok(!!window.d3); };
      s.onerror = function () { d3Promise = null; ok(false); };
      document.head.appendChild(s);
    });
    return d3Promise;
  }

  function loadFonts() {
    if (document.getElementById('ew-fonts')) return;
    var l = document.createElement('link');
    l.id = 'ew-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400..800&family=Figtree:wght@400..700&display=swap';
    document.head.appendChild(l);
  }

  function boot(ROOT) {
    var dash, INST;
    var LANG = (window.I18N && I18N.lang) || 'id';
    var LOC = LANG === 'id' ? 'id-ID' : 'en-US';
    var DLOC = LANG === 'id' ? 'id-ID' : LANG === 'ar' ? 'ar-u-nu-latn' : 'en-GB';
    function TR1(s) { return (LANG === 'id' || !window.EW_I18N) ? s : window.EW_I18N.tr(LANG, s); }
    function TR(raw) {
      var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw);
      if (!m[2]) return raw;
      var t = TR1(m[2]);
      return t === m[2] ? raw : m[1] + t + m[3];
    }
    function TRANSLATE(root) {
      if (LANG === 'id' || !root) return;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) {
        if (n.__ew) continue;
        n.__ew = 1;
        var t = TR(n.nodeValue);
        if (t !== n.nodeValue) n.nodeValue = t;
      }
      var els = root.querySelectorAll ? root.querySelectorAll('[aria-label]') : [];
      for (var i = 0; i < els.length; i++) {
        if (els[i].__ewa) continue;
        els[i].__ewa = 1;
        els[i].setAttribute('aria-label', TR(els[i].getAttribute('aria-label')));
      }
      if (root.getAttribute && root.getAttribute('aria-label') && !root.__ewa) { root.__ewa = 1; root.setAttribute('aria-label', TR(root.getAttribute('aria-label'))); }
    }

/* ===== RUNTIME: data, mode, Firebase, status sensor (tidak perlu diubah) ===== */
(function () {
  'use strict';
  var C = CFG;
  var DUMMY = DUMMY_DATA;
  var IDS = ['kpi', 'reservoir', 'blocks', 'friday', 'level_accuracy', 'meter_accuracy', 'energy_budget', 'energy', 'link', 'alerts', 'events', 'mnf'];
  var FB_APP = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
  var FB_DB = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js';
  var MODE_KEY = 'ecowater.mode';
  var NOFMT = { no: 1, key: 1 };

  /* ---------- Mesin data kecil (pengganti runtime artifact) ---------- */
  var store = {}, calcs = {}, draws = {};
  function evalCalc(id) {
    var c = calcs[id], ins = c.inputs.map(function (i) { return dash.data(i); });
    for (var k = 0; k < ins.length; k++) { if (ins[k].status !== 'ok') return { status: ins[k].status === 'error' ? 'error' : 'loading', data: null }; }
    try { return { status: 'ok', data: c.fn.apply(null, ins.map(function (x) { return x.data; })) }; }
    catch (e) { return { status: 'error', data: null }; }
  }
  dash = {
    data: function (id) { if (store[id]) return store[id]; if (calcs[id]) return evalCalc(id); return { status: 'missing', data: [] }; },
    calc: function (id, o) { calcs[id] = o; },
    draw: function (n, f) { draws[n] = f; }
  };
  function redraw() {
    Object.keys(draws).forEach(function (n) {
      var els = ROOT.querySelectorAll('[data-draw="' + n + '"]');
      for (var i = 0; i < els.length; i++) { try { draws[n](els[i]); } catch (e) { if (window.console) console.error('draw ' + n, e); } }
    });
    TRANSLATE(ROOT);
  }
  var rafId = 0;
  function scheduleRedraw() { if (rafId) return; rafId = requestAnimationFrame(function () { rafId = 0; redraw(); }); }

  /* ---------- Adaptor: JSON Firebase (objek bernomor) -> baris dashboard ---------- */
  // Firebase membuang nol di belakang koma (68.0 jadi 68). Jumlah desimal karenanya
  // disimpan di data: "dp" untuk seluruh baris, "dp_<kolom>" untuk pengecualian.
  function fmtRow(o) {
    var out = {};
    Object.keys(o).forEach(function (k) {
      if (k === 'dp' || k === 'order' || k.indexOf('dp_') === 0) return;
      var v = o[k];
      if (typeof v === 'number' && !NOFMT[k]) {
        var d = o['dp_' + k] !== undefined ? o['dp_' + k] : o.dp;
        out[k] = d !== undefined ? v.toFixed(d) : String(v);
      } else if (typeof v === 'number') { out[k] = String(v); }
      else { out[k] = v === undefined ? null : v; }
    });
    return out;
  }
  function rowsFrom(node) {
    if (!node || typeof node !== 'object') return null;
    var rows = Object.keys(node).map(function (k) { var o = Object.assign({}, node[k]); if (o.key === undefined) o.key = k; return o; });
    rows.sort(function (a, b) {
      var x = typeof a.order === 'number' ? a.order : 1e9, y = typeof b.order === 'number' ? b.order : 1e9;
      return x !== y ? x - y : (String(a.key) < String(b.key) ? -1 : 1);
    });
    return rows.map(fmtRow);
  }
  function applyData(val) {
    IDS.forEach(function (id) {
      var rows = val ? rowsFrom(val[id]) : null;
      store[id] = rows && rows.length ? { status: 'ok', data: rows } : { status: 'missing', data: [] };
    });
    scheduleRedraw();
  }
  function setAll(status) { IDS.forEach(function (id) { store[id] = { status: status, data: [] }; }); }

  /* ---------- Status sensor ---------- */
  var mode = 'dummy', live = null, liveTs = null, fbState = 'idle', fbConnected = null, offsetMs = 0;
  var unsubs = [], runId = 0, dummyTimer = 0, dummyLive = null, ro = null;
  function $(id) { return ROOT.querySelector('#' + id); }
  var tfmt = new Intl.DateTimeFormat(DLOC, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: C.timeZone || 'Asia/Jakarta' });
  function nfx(v, d) { return new Intl.NumberFormat(LOC, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v); }
  function ago(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    if (s < 10) return 'baru saja';
    if (s < 60) return s + ' detik lalu';
    var m = Math.floor(s / 60);
    if (m < 60) return m + ' menit lalu';
    var h = Math.floor(m / 60);
    if (h < 48) return h + ' jam ' + (m % 60) + ' menit lalu';
    return Math.floor(h / 24) + ' hari lalu';
  }
  function tsOf(l) { if (!l || typeof l.ts !== 'number') return null; return l.ts < 1e11 ? l.ts * 1000 : l.ts; }
  function nowMs() { return Date.now() + offsetMs; }
  function lastText() { var t = tsOf(live); return t === null ? null : 'Data terakhir: ' + tfmt.format(new Date(t)) + ' ' + (C.timeZoneLabel || '') + ' (' + ago(nowMs() - t) + ')'; }

  /* Panel air: satu elemen tetap, hanya nilainya yang diperbarui supaya gerak air tidak terputus */
  function airInfo() {
    if (!live) return null;
    var s = [];
    if (typeof live.volume_m3 === 'number') s.push(['Volume', nfx(live.volume_m3, 1), 'm³']);
    if (typeof live.outflow_lpm === 'number') s.push(['Debit keluar', nfx(live.outflow_lpm, 0), 'L/menit']);
    if (typeof live.cum_today_m3 === 'number') s.push(['Konsumsi hari ini', nfx(live.cum_today_m3, 1), 'm³']);
    if (typeof live.battery_v === 'number') s.push(['Baterai', nfx(live.battery_v, 2), 'V']);
    if (typeof live.rssi_dbm === 'number') s.push(['Sinyal (RSSI)', nfx(live.rssi_dbm, 0), 'dBm']);
    return { pct: typeof live.volume_pct === 'number' ? live.volume_pct : null, debit: live.outflow_lpm, stat: s };
  }
  var pctTampil = 0, pctRaf = 0, pctPasti = 0;
  function hitungKe(v) {
    var el = $('ew-pct'); cancelAnimationFrame(pctRaf); clearTimeout(pctPasti);
    if (v === null) { el.textContent = '—'; pctTampil = 0; return; }
    var dari = pctTampil, t0 = performance.now(), diam = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (diam || Math.round(dari) === Math.round(v)) { pctTampil = v; el.textContent = nfx(v, 0); return; }
    // jaminan: nilai akhir selalu tampil walau animasi tersendat
    pctPasti = setTimeout(function () { cancelAnimationFrame(pctRaf); pctTampil = v; el.textContent = nfx(v, 0); }, 1200);
    (function langkah(t) {
      var k = Math.min(1, Math.max(0, (t - t0) / 1100)); k = 1 - Math.pow(1 - k, 3);
      pctTampil = dari + (v - dari) * k; el.textContent = nfx(pctTampil, 0);
      if (k < 1) pctRaf = requestAnimationFrame(langkah);
    })(t0);
  }
  function renderLive() {
    var box = $('ew-air'); if (!box) return;
    var a = airInfo(), p = a && a.pct !== null ? Math.min(100, Math.max(0, a.pct)) : null;
    box.style.setProperty('--isi', p === null ? 0 : p);
    box.classList.toggle('mengalir', !!(a && a.debit > 0 && p));
    hitungKe(p);
    $('ew-level').textContent = p === null ? 'Belum terbaca' : p < 25 ? 'CRITICAL' : p < 50 ? 'WARNING' : 'NORMAL';
    $('ew-levelket').textContent = p === null ? 'Menunggu sensor level' : a.ket || 'Isi reservoir';
    var st = $('ew-live'); st.replaceChildren();
    (a ? a.stat : []).forEach(function (x) {
      var d = document.createElement('div'), l = document.createElement('span'), b = document.createElement('b'), u = document.createElement('u');
      l.textContent = x[0]; b.textContent = x[1]; u.textContent = ' ' + x[2];
      d.appendChild(l); d.appendChild(b); d.appendChild(u);
      if (x[3]) { var n = document.createElement('small'); n.textContent = x[3]; d.appendChild(n); }
      st.appendChild(d);
    });
    TRANSLATE(box);
  }
  function renderStatus() {
    var st = $('ew-status'); if (!st) return;
    var state = 'warn', main = '', sub = '';
    if (mode === 'dummy') {
      state = 'dummy'; main = 'Mode Dummy';
      sub = C.dummyTickSeconds > 0 ? 'Data contoh · bacaan langsung simulasi' : 'Data contoh';
    } else if (fbState === 'unconfigured') {
      main = 'Firebase belum dikonfigurasi'; sub = 'Isi js/ecowater-config.js';
    } else if (fbState === 'denied') {
      state = 'offline'; main = 'Akses ditolak'; sub = 'Periksa aturan database (.read)';
    } else if (fbState === 'error') {
      state = 'offline'; main = 'Gagal terhubung ke Firebase'; sub = 'Periksa koneksi dan konfigurasi';
    } else if (fbState === 'connecting') {
      main = 'Menghubungkan ke Firebase…'; sub = '';
    } else {
      var t = tsOf(live), limit = (C.offlineAfterMinutes || 15) * 60000;
      if (t === null) { main = 'Belum ada data sensor'; sub = 'Menunggu data di /' + C.basePath + '/live'; }
      else if (nowMs() - t > limit) { state = 'offline'; main = 'Sensor offline'; sub = lastText(); }
      else { state = 'online'; main = 'Sensor online'; sub = lastText(); }
      if (fbConnected === false) { sub = (sub ? sub + ' · ' : '') + 'mencoba tersambung lagi…'; main = 'Koneksi Firebase terputus'; if (state === 'online') state = 'warn'; }
    }
    st.setAttribute('data-state', state);
    $('ew-st-main').textContent = main;
    $('ew-st-sub').textContent = sub;
    TRANSLATE(st);
  }
  var tick = setInterval(function () { if (mode === 'asli' && fbState === 'ok') renderStatus(); }, 1000);

  /* ---------- Mode Dummy ---------- */
  function startDummy() {
    applyData(DUMMY.data);
    dummyLive = Object.assign({}, DUMMY.live, { ts: Date.now() });
    live = dummyLive; fbState = 'idle'; renderStatus(); renderLive();
    var sec = C.dummyTickSeconds;
    if (sec > 0) {
      dummyTimer = setInterval(function () {
        var d = dummyLive, rnd = function (a) { return (Math.random() - 0.5) * 2 * a; };
        d.outflow_lpm = Math.max(5, Math.round(d.outflow_lpm + rnd(4)));
        d.volume_m3 = Math.min(158, Math.max(45, d.volume_m3 + (d.inflow_lpm - d.outflow_lpm) * (sec / 60) / 1000 + rnd(0.3)));
        d.volume_pct = d.volume_m3 / 160 * 100;
        d.level_cm = 30 + d.volume_m3 / 63.06 * 100; d.distance_cm = 310 - d.level_cm;
        d.cum_today_m3 += d.outflow_lpm * sec / 60 / 1000;
        d.battery_v = Math.min(4.13, Math.max(3.56, d.battery_v + rnd(0.01)));
        d.rssi_dbm = Math.round(-111 + rnd(3));
        d.ts = Date.now(); d.seq += 1;
        live = d; renderStatus(); renderLive();
      }, sec * 1000);
    }
  }

  /* ---------- Mode Asli (Firebase Realtime Database) ---------- */
  function configured() {
    var f = C.firebase || {};
    return !!(f.databaseURL && f.apiKey && String(f.databaseURL).indexOf('ISI_') < 0 && String(f.apiKey).indexOf('ISI_') < 0);
  }
  function startFirebase() {
    live = null; liveTs = null; fbConnected = null; offsetMs = 0;
    if (!configured()) { fbState = 'unconfigured'; setAll('missing'); renderStatus(); renderLive(); scheduleRedraw(); return; }
    fbState = 'connecting'; setAll('loading'); renderStatus(); renderLive(); scheduleRedraw();
    var gen = ++runId;
    Promise.all([import(FB_APP), import(FB_DB)]).then(function (m) {
      if (gen !== runId) return;
      var app = m[0].getApps().length ? m[0].getApp() : m[0].initializeApp(C.firebase);
      var db = m[1].getDatabase(app), base = String(C.basePath || 'ecowater').replace(/^\/|\/$/g, '');
      function fail(e) { if (gen !== runId) return; fbState = (e && /permission/i.test(String(e.message || e))) ? 'denied' : 'error'; setAll('error'); renderStatus(); scheduleRedraw(); }
      unsubs.push(m[1].onValue(m[1].ref(db, '.info/connected'), function (s) { fbConnected = !!s.val(); renderStatus(); }));
      unsubs.push(m[1].onValue(m[1].ref(db, '.info/serverTimeOffset'), function (s) { offsetMs = +s.val() || 0; }));
      unsubs.push(m[1].onValue(m[1].ref(db, base + '/data'), function (s) { if (gen !== runId) return; if (fbState === 'connecting') fbState = 'ok'; applyData(s.val()); renderStatus(); }, fail));
      unsubs.push(m[1].onValue(m[1].ref(db, base + '/live'), function (s) { if (gen !== runId) return; if (fbState === 'connecting') fbState = 'ok'; live = s.val(); renderStatus(); renderLive(); }, fail));
    }).catch(function () { if (gen !== runId) return; fbState = 'error'; setAll('error'); renderStatus(); scheduleRedraw(); });
  }

  /* ---------- Pengalih mode ---------- */
  function stopAll() { runId++; unsubs.forEach(function (u) { try { u(); } catch (e) { } }); unsubs = []; if (dummyTimer) { clearInterval(dummyTimer); dummyTimer = 0; } }
  function setMode(m, persist) {
    mode = m; stopAll();
    if (persist) { try { localStorage.setItem(MODE_KEY, m); } catch (e) { } }
    var btns = ROOT.querySelectorAll('[data-mode]');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', String(btns[i].getAttribute('data-mode') === m));
    if (m === 'dummy') startDummy(); else startFirebase();
  }
  function initialMode() {
    if (C.allowModeSwitch === false) return C.defaultMode === 'asli' ? 'asli' : 'dummy';
    var m = null;
    try { m = new URLSearchParams(location.search).get('mode'); } catch (e) { }
    if (m !== 'dummy' && m !== 'asli') { try { m = localStorage.getItem(MODE_KEY); } catch (e) { } }
    return (m === 'dummy' || m === 'asli') ? m : (C.defaultMode === 'asli' ? 'asli' : 'dummy');
  }
  function start() {
    var root = ROOT;
    if (!window.d3) { root.textContent = 'Pustaka d3 gagal dimuat. Dashboard memerlukan koneksi internet untuk memuat d3 dari CDN.'; return; }
    var btns = ROOT.querySelectorAll('[data-mode]');
    for (var i = 0; i < btns.length; i++) {
      if (C.allowModeSwitch === false) btns[i].parentNode.hidden = true;
      btns[i].addEventListener('click', function (ev) { setMode(ev.currentTarget.getAttribute('data-mode'), true); });
    }
    var lastW = 0;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(function () { var w = root.clientWidth; if (w !== lastW) { lastW = w; scheduleRedraw(); } }); ro.observe(root);
    } else { window.addEventListener('resize', scheduleRedraw); }
    setMode(initialMode(), false);
  }
  function destroy() { stopAll(); clearInterval(tick); cancelAnimationFrame(pctRaf); clearTimeout(pctPasti); if (ro) ro.disconnect(); window.removeEventListener('resize', scheduleRedraw); if (rafId) cancelAnimationFrame(rafId); }
  INST = { rowsFrom: rowsFrom, store: store, setMode: function (m) { setMode(m, true); }, start: start, redraw: redraw, destroy: destroy };
})();




(function(){
var nfc={};
function nf(d){return nfc[d]||(nfc[d]=new Intl.NumberFormat(LOC,{minimumFractionDigits:d,maximumFractionDigits:d}));}
function dec(raw){var s=String(raw).trim();var i=s.indexOf('.');return i<0?0:s.length-i-1;}
function N(raw){return nf(dec(raw)).format(+raw);}
function sgn(raw){var v=+raw;return (v>0?'+':v<0?'−':'')+nf(dec(raw)).format(Math.abs(v));}
function idd(t){return String(t==null?'':t).replace(/(\d)\.(\d)/g,'$1,$2');}
function rowsOf(id){var d=dash.data(id);return d.status==='ok'&&d.data?d.data:null;}
function valOf(id){var d=dash.data(id);return d.status==='ok'?d.data:null;}
function wait(el,ids){var bad=false,err=false;ids.forEach(function(i){var s=dash.data(i).status;if(s!=='ok'){bad=true;if(s==='error')err=true;}});if(!bad)return false;el.replaceChildren();el.textContent=err?'Data gagal dimuat.':'—';return true;}
function by(rows){var o={};rows.forEach(function(r){o[r.key]=r;});return o;}
function mk(p,tag,cls,txt,src,field,where){var e=p.append(tag);if(cls)e.attr('class',cls);if(txt!=null)e.text(txt);if(src){e.attr('data-source',src);if(field)e.attr('data-field',field);if(where)e.attr('data-where',where);}return e;}
function tip(el){var t=document.createElement('div');t.className='ew-tip';el.appendChild(t);return {show:function(lines,ev){t.replaceChildren();lines.forEach(function(l,i){var d=document.createElement('div');d.textContent=TR1(l);if(i===0)d.style.fontWeight='650';t.appendChild(d);});var r=el.getBoundingClientRect();var x=ev.clientX-r.left+14,y=ev.clientY-r.top-12;t.style.opacity='1';var w=t.offsetWidth,h=t.offsetHeight;if(x+w>r.width)x=ev.clientX-r.left-w-14;if(x<0)x=0;t.style.left=x+'px';t.style.top=Math.max(0,y-h)+'px';},hide:function(){t.style.opacity='0';}};}
function hook(sel,T,fn){sel.on('pointermove',function(ev,d){T.show(fn(d),ev);}).on('pointerdown',function(ev,d){T.show(fn(d),ev);}).on('pointerleave',function(){T.hide();});}
var SC={'NORMAL':'#56733a','WARNING':'#9a6a1b','CRITICAL':'#a83a24','SUSPECTED LEAK':'#7a4b6b','NODE FAULT':'#5a6152'};
var MON=new Intl.DateTimeFormat(DLOC,{day:'numeric',month:'short',timeZone:'UTC'});

dash.calc('uplift',{title:'Kenaikan konsumsi Jumat dibanding hari biasa (%)',description:'Konsumsi Jumat dibagi konsumsi hari biasa, dikurangi 1.',inputs:['kpi'],fn:function(kpi){var r=kpi.find(function(x){return x.key==='regular_day';}),f=kpi.find(function(x){return x.key==='friday';});return Math.round((+f.value/+r.value-1)*1000)/10;}});
dash.calc('flowprofile',{title:'Debit rata-rata per blok (L/menit)',description:'Konsumsi rata-rata blok (m³ × 1000) dibagi durasi blok (menit); blok B7 dipecah di tengah malam.',inputs:['blocks'],fn:function(blocks){var out=[];function h(t){var p=t.split(':');return +p[0]+ +p[1]/60;}blocks.forEach(function(b){var q=b.time.split('–'),s=h(q[0]),e=h(q[1]);var f=Math.round(+b.mean_m3*1000/(+b.hours*60)*10)/10;if(e<s){out.push({block:b.block,start:s,end:24,flow:f});out.push({block:b.block,start:0,end:e,flow:f});}else{out.push({block:b.block,start:s,end:e,flow:f});}});out.sort(function(a,b){return a.start-b.start;});return out;}});
dash.calc('levelmape',{title:'MAPE sensor level (%)',description:'Rata-rata galat persen kelima titik uji.',inputs:['level_accuracy'],fn:function(rows){var t=0;rows.forEach(function(r){t+=+r.error_pct;});return Math.round(t/rows.length*100)/100;}});
dash.calc('solarratio',{title:'Panen surya dibanding beban harian',description:'Panen panel surya (Wh/hari) dibagi beban desain (Wh/hari).',inputs:['energy'],fn:function(rows){var s=rows.find(function(x){return x.key==='solar';}),l=rows.find(function(x){return x.key==='load';});return Math.round(+s.value/+l.value*10)/10;}});
dash.calc('mahshare',{title:'Porsi konsumsi arus node',description:'Muatan tiap kondisi (mAh/hari) dibagi total, dalam persen.',inputs:['energy_budget'],fn:function(rows){var t=0;rows.forEach(function(r){t+=+r.mah;});return rows.map(function(r){return {key:r.key,condition:r.condition,mah:r.mah,share:Math.round(+r.mah/t*1000)/10};});}});
dash.calc('etotal',{title:'Total konsumsi arus node (mAh/hari)',description:'Jumlah muatan semua kondisi.',inputs:['energy_budget'],fn:function(rows){var t=0;rows.forEach(function(r){t+=+r.mah;});return Math.round(t*10)/10;}});

dash.draw('v',function(el){var id=el.dataset.source;if(wait(el,[id]))return;var rows=rowsOf(id);var w=(el.dataset.where||'').split('=');var r=rows.find(function(x){return x[w[0]]===w[1];});if(!r){el.textContent='—';return;}var f=el.dataset.field||'value';el.textContent=f==='value'?N(r.value):r[f];});
dash.draw('c',function(el){var id=el.dataset.source;if(wait(el,[id]))return;var v=valOf(id);el.textContent=(v==null)?'—':N(v);});

dash.draw('chips',function(el){if(wait(el,['alerts']))return;el.replaceChildren();var d3el=d3.select(el);rowsOf('alerts').forEach(function(r){if(r.count==null||r.count==='')return;var c=d3el.append('span').attr('class','ew-chip');c.append('i').style('background',SC[r.status]||'#fff');mk(c,'span','',N(r.count),'alerts','count','status='+r.status);c.append('span').text(' '+r.status);});});

dash.draw('kpis',function(el){if(wait(el,['kpi']))return;el.replaceChildren();var root=d3.select(el);rowsOf('kpi').forEach(function(r){if(r.key==='mean_daily')return;var w='key='+r.key;var c=root.append('div').attr('class','ew-kpi').attr('data-tone',r.tone);mk(c,'div','ew-kpi-l',r.label,'kpi','label',w);var v=c.append('div').attr('class','ew-kpi-v');mk(v,'span','ew-num',N(r.value),'kpi','value',w);mk(v,'span','ew-unit',r.unit,'kpi','unit',w);mk(c,'div','ew-kpi-n',r.note,'kpi','note',w);});});

dash.draw('tank',function(el){
if(wait(el,['reservoir','kpi']))return;
var R=by(rowsOf('reservoir')),K=by(rowsOf('kpi'));
var max=+R.usable.value,minV=+K.min_volume.value;
el.replaceChildren();
var W=Math.max(300,el.clientWidth),H=340,top=14,bot=14,bx=14,bw=84;
var y=d3.scaleLinear([0,max],[H-bot,top]);
var svg=d3.select(el).append('svg').attr('viewBox','0 0 '+W+' '+H).attr('width','100%').attr('height',H).attr('role','img').attr('aria-label','Tangki reservoir berisi maksimum '+N(R.usable.value)+' meter kubik. Zona normal di atas '+N(R.warn.value)+', waspada antara '+N(R.crit.value)+' dan '+N(R.warn.value)+', kritis di bawah '+N(R.crit.value)+'. Volume terendah '+N(K.min_volume.value)+' meter kubik.');
var defs=svg.append('defs');
defs.append('clipPath').attr('id','ew-clip').append('rect').attr('x',bx).attr('y',top).attr('width',bw).attr('height',H-top-bot).attr('rx',18);
var g=defs.append('linearGradient').attr('id','ew-water').attr('x1',0).attr('x2',0).attr('y1',0).attr('y2',1);
g.append('stop').attr('offset','0%').attr('stop-color','#5db0a6');g.append('stop').attr('offset','100%').attr('stop-color','#124a52');
var cg=svg.append('g').attr('clip-path','url(#ew-clip)');
cg.append('rect').attr('x',bx).attr('width',bw).attr('y',y(+R.crit.value)).attr('height',y(0)-y(+R.crit.value)).attr('fill','rgba(181,65,43,.16)');
cg.append('rect').attr('x',bx).attr('width',bw).attr('y',y(+R.warn.value)).attr('height',y(+R.crit.value)-y(+R.warn.value)).attr('fill','rgba(192,142,58,.18)');
cg.append('rect').attr('x',bx).attr('width',bw).attr('y',y(max)).attr('height',y(+R.warn.value)-y(max)).attr('fill','rgba(112,143,76,.13)');
var yv=y(minV),pts=[],i;for(i=0;i<=bw;i+=3){pts.push([bx+i,yv+3*Math.sin(i/bw*Math.PI*4)]);}
var dpath='M'+pts.map(function(p){return p[0]+','+p[1];}).join('L')+'L'+(bx+bw)+','+(H-bot)+'L'+bx+','+(H-bot)+'Z';
cg.append('path').attr('d',dpath).attr('fill','url(#ew-water)').attr('opacity',.92);
svg.append('rect').attr('x',bx).attr('y',top).attr('width',bw).attr('height',H-top-bot).attr('rx',18).attr('fill','none').attr('stroke','var(--color-border-line)').attr('stroke-width',2);
var narrow=W<360;
['usable','warn','crit','reserve'].forEach(function(k){var r=R[k],yy=y(+r.value);svg.append('line').attr('x1',bx-4).attr('x2',bx+bw+8).attr('y1',yy).attr('y2',yy).attr('stroke','var(--cds-chart-reference,#94a3b8)').attr('stroke-dasharray','3 3');var lab=narrow?r.label.split(' (')[0]:r.label;svg.append('text').attr('x',bx+bw+14).attr('y',yy+4).text(N(r.value)+' '+r.unit+' · '+lab);});
var py=yv;svg.append('rect').attr('x',bx+bw+8).attr('y',py-11).attr('width',narrow?124:134).attr('height',22).attr('rx',11).attr('fill','#217b78');
svg.append('text').attr('x',bx+bw+18).attr('y',py+4).attr('fill','#fff').style('fill','#fff').style('font-weight',650).text('Terendah '+N(K.min_volume.value)+' '+K.min_volume.unit);
});

dash.draw('resfacts',function(el){if(wait(el,['reservoir']))return;el.replaceChildren();var R=by(rowsOf('reservoir')),root=d3.select(el);['nominal','area_design','area_eff','distance','head','people','pump','fill'].forEach(function(k){var r=R[k];if(!r)return;var w='key='+k;var row=root.append('div').attr('class','ew-fact');mk(row,'span','',r.label,'reservoir','label',w);var b=row.append('b');mk(b,'span','',N(r.value),'reservoir','value',w);b.append('span').text(' ');mk(b,'span','ew-u',r.unit,'reservoir','unit',w);});});

dash.draw('blocks',function(el){
if(wait(el,['blocks']))return;
var rows=rowsOf('blocks');el.replaceChildren();
var W=Math.max(300,el.clientWidth),H=290,m={t:28,r:6,b:46,l:34};
var x=d3.scaleBand(rows.map(function(d){return d.block;}),[m.l,W-m.r]).padding(0.26);
var y=d3.scaleLinear([0,d3.max(rows,function(d){return +d.p95_m3;})*1.12],[H-m.b,m.t]);
var svg=d3.select(el).append('svg').attr('viewBox','0 0 '+W+' '+H).attr('width','100%').attr('height',H).attr('role','img').attr('aria-label','Diagram batang konsumsi rata-rata per blok waktu; blok B1 terbesar dengan '+N(rows[0].mean_m3)+' meter kubik atau '+N(rows[0].share_pct)+' persen dari total harian.');
var defs=svg.append('defs');
[['ew-g1','#217b78','#124a52',1],['ew-g2','#5db0a6','#217b78',.55]].forEach(function(c){var g=defs.append('linearGradient').attr('id',c[0]).attr('x1',0).attr('x2',0).attr('y1',0).attr('y2',1);g.append('stop').attr('offset','0%').attr('stop-color',c[1]).attr('stop-opacity',c[3]);g.append('stop').attr('offset','100%').attr('stop-color',c[2]).attr('stop-opacity',c[3]);});
y.ticks(4).forEach(function(t){svg.append('line').attr('x1',m.l).attr('x2',W-m.r).attr('y1',y(t)).attr('y2',y(t)).attr('stroke','var(--cds-chart-grid,var(--color-border-line))');svg.append('text').attr('x',m.l-6).attr('y',y(t)+4).attr('text-anchor','end').text(t);});
var bw=x.bandwidth(),showTime=bw>62;
var T=tip(el);
var cols=svg.selectAll('g.c').data(rows).join('g').attr('class','c');
cols.append('rect').attr('x',function(d){return x(d.block);}).attr('width',bw).attr('y',function(d){return y(+d.mean_m3);}).attr('height',function(d){return y(0)-y(+d.mean_m3);}).attr('rx',9).attr('fill',function(d){return d.block==='B1'?'url(#ew-g1)':'url(#ew-g2)';});
cols.append('line').attr('x1',function(d){return x(d.block)-3;}).attr('x2',function(d){return x(d.block)+bw+3;}).attr('y1',function(d){return y(+d.p95_m3);}).attr('y2',function(d){return y(+d.p95_m3);}).attr('stroke','var(--color-fg)').attr('stroke-width',2.5).attr('stroke-linecap','round');
cols.append('text').attr('class','ew-strong').attr('x',function(d){return x(d.block)+bw/2;}).attr('y',function(d){return y(+d.p95_m3)-8;}).attr('text-anchor','middle').text(function(d){return N(d.share_pct)+'%';});
cols.append('text').attr('class','ew-strong').attr('x',function(d){return x(d.block)+bw/2;}).attr('y',H-m.b+17).attr('text-anchor','middle').text(function(d){return d.block;});
if(showTime){cols.append('text').attr('x',function(d){return x(d.block)+bw/2;}).attr('y',H-m.b+31).attr('text-anchor','middle').style('font-size','10px').text(function(d){return d.time;});}
var hit=cols.append('rect').attr('x',function(d){return x(d.block)-(x.step()-bw)/2;}).attr('width',x.step()).attr('y',m.t).attr('height',H-m.t-m.b).attr('fill','transparent');
hook(hit,T,function(d){return [d.block+' · '+d.time,'Rata-rata '+N(d.mean_m3)+' m³ (SD '+N(d.sd_m3)+')','P95 '+N(d.p95_m3)+' m³ · '+N(d.share_pct)+'% dari total harian',idd(d.activity)];});
});

dash.draw('flow',function(el){
if(wait(el,['flowprofile','mnf','blocks']))return;
var seg=rowsOf('flowprofile'),M=by(rowsOf('mnf')),B={};rowsOf('blocks').forEach(function(b){B[b.block]=b;});
el.replaceChildren();
var W=Math.max(300,el.clientWidth),H=290,m={t:20,r:10,b:30,l:40};
var x=d3.scaleLinear([0,24],[m.l,W-m.r]);
var y=d3.scaleLinear([0,d3.max(seg,function(s){return s.flow;})*1.15],[H-m.b,m.t]).nice();
var svg=d3.select(el).append('svg').attr('viewBox','0 0 '+W+' '+H).attr('width','100%').attr('height',H).attr('role','img').attr('aria-label','Grafik langkah debit rata-rata sepanjang hari; debit tertinggi pada blok B1 sekitar '+N(seg.filter(function(s){return s.block==='B1';})[0].flow)+' liter per menit.');
var defs=svg.append('defs');
[['ew-f1','#217b78','#124a52',1],['ew-f2','#5db0a6','#217b78',.5]].forEach(function(c){var g=defs.append('linearGradient').attr('id',c[0]).attr('x1',0).attr('x2',0).attr('y1',0).attr('y2',1);g.append('stop').attr('offset','0%').attr('stop-color',c[1]).attr('stop-opacity',c[3]);g.append('stop').attr('offset','100%').attr('stop-color',c[2]).attr('stop-opacity',c[3]);});
y.ticks(4).forEach(function(t){svg.append('line').attr('x1',m.l).attr('x2',W-m.r).attr('y1',y(t)).attr('y2',y(t)).attr('stroke','var(--cds-chart-grid,var(--color-border-line))');svg.append('text').attr('x',m.l-6).attr('y',y(t)+4).attr('text-anchor','end').text(t);});
var xt=W<560?[0,6,12,18,24]:[0,3,6,9,12,15,18,21,24];
xt.forEach(function(t){svg.append('text').attr('x',x(t)).attr('y',H-m.b+17).attr('text-anchor',t===0?'start':t===24?'end':'middle').text((t<10?'0':'')+t+':00');});
var T=tip(el);
var g=svg.selectAll('g.s').data(seg).join('g').attr('class','s');
g.append('rect').attr('x',function(d){return x(d.start)+1;}).attr('width',function(d){return Math.max(1,x(d.end)-x(d.start)-2);}).attr('y',function(d){return y(d.flow);}).attr('height',function(d){return y(0)-y(d.flow);}).attr('rx',5).attr('fill',function(d){return d.block==='B1'?'url(#ew-f1)':'url(#ew-f2)';});
g.filter(function(d){return x(d.end)-x(d.start)>26;}).append('text').attr('class','ew-strong').attr('x',function(d){return (x(d.start)+x(d.end))/2;}).attr('y',function(d){return y(d.flow)-6;}).attr('text-anchor','middle').text(function(d){return d.block;});
var yl=y(+M.baseline.value);
svg.append('line').attr('x1',m.l).attr('x2',W-m.r).attr('y1',yl).attr('y2',yl).attr('stroke','#c66b3d').attr('stroke-width',2).attr('stroke-dasharray','5 4');
svg.append('text').attr('x',W-m.r-4).attr('y',m.t+2).attr('text-anchor','end').style('paint-order','stroke').style('stroke','var(--color-panel)').style('stroke-width','4px').text('MNF '+N(M.baseline.value)+' '+M.baseline.unit);
var hit=g.append('rect').attr('x',function(d){return x(d.start);}).attr('width',function(d){return x(d.end)-x(d.start);}).attr('y',m.t).attr('height',H-m.t-m.b).attr('fill','transparent');
hook(hit,T,function(d){var b=B[d.block];return [d.block+' · '+b.time,'≈ '+nf(1).format(d.flow)+' L/menit rata-rata','Konsumsi blok '+N(b.mean_m3)+' m³ dalam '+N(b.hours)+' jam'];});
});

dash.draw('friday',function(el){
if(wait(el,['friday','reservoir']))return;
var rows=rowsOf('friday'),R=by(rowsOf('reservoir'));el.replaceChildren();
var root=d3.select(el);
rows.forEach(function(r){
var w='key='+r.key;var mx=Math.max(+r.regular,+r.friday);if(r.key==='per_person')mx=Math.max(mx,+R.plan_high.value);mx=mx*1.18;
var box=root.append('div').attr('class','ew-pair');
var h=box.append('div').attr('class','ew-pair-h');mk(h,'span','',r.label,'friday','label',w);mk(h,'span','ew-u',r.unit,'friday','unit',w);
[['regular','Hari biasa','ew-fb'],['friday','Jumat','ew-fo']].forEach(function(c){
var line=box.append('div').attr('class','ew-bar');line.append('span').text(c[1]);
var tr=line.append('div').attr('class','ew-track');
if(r.key==='per_person'){tr.append('div').attr('class','ew-band').style('left',(+R.plan_low.value/mx*100)+'%').style('width',((+R.plan_high.value-+R.plan_low.value)/mx*100)+'%');}
var f=mk(tr,'div','ew-fill '+c[2],N(r[c[0]]),'friday',c[0],w);f.style('width',(+r[c[0]]/mx*100)+'%');
});
if(r.key==='per_person'){var cp=box.append('p').attr('class','ew-cap');cp.append('span').text('Acuan pesantren ');mk(cp,'b','',N(R.plan_low.value),'reservoir','value','key=plan_low');cp.append('span').text('–');mk(cp,'b','',N(R.plan_high.value),'reservoir','value','key=plan_high');cp.append('span').text(' '+R.plan_high.unit);}
});
});

dash.draw('leveltb',function(el){if(wait(el,['level_accuracy']))return;el.replaceChildren();rowsOf('level_accuracy').forEach(function(r){var tr=d3.select(el).append('tr').attr('data-key',r.no);tr.append('td').text(r.no);tr.append('td').text(N(r.manual_cm));tr.append('td').text(N(r.sensor_cm));tr.append('td').text(N(r.diff_cm));tr.append('td').text(N(r.error_pct)).style('background','linear-gradient(90deg,rgba(33,123,120,.26) '+Math.min(100,+r.error_pct/2*100)+'%,transparent '+Math.min(100,+r.error_pct/2*100)+'%)');});});

dash.draw('meter',function(el){
if(wait(el,['meter_accuracy','reservoir']))return;
var rows=rowsOf('meter_accuracy'),R=by(rowsOf('reservoir')),spec=+R.meter_spec.value;
el.replaceChildren();
var W=Math.max(300,el.clientWidth),rh=58,m={t:30,r:16,b:28,l:16},H=m.t+rows.length*rh+m.b;
var lim=Math.ceil(Math.max(spec,d3.max(rows,function(r){return Math.abs(+r.error_pct);}))+0.5);
var x=d3.scaleLinear([-lim,lim],[m.l,W-m.r]);
var svg=d3.select(el).append('svg').attr('viewBox','0 0 '+W+' '+H).attr('width','100%').attr('height',H).attr('role','img').attr('aria-label','Galat meter air terhadap uji volumetrik pada aliran rendah, sedang, dan tinggi, dengan batas spesifikasi plus minus '+N(spec)+' persen.');
svg.append('rect').attr('x',x(-spec)).attr('width',x(spec)-x(-spec)).attr('y',m.t-8).attr('height',rows.length*rh+8).attr('rx',10).attr('fill','rgba(112,143,76,.12)').attr('stroke','#708f4c').attr('stroke-dasharray','4 3');
svg.append('text').attr('x',x(0)).attr('y',m.t-14).attr('text-anchor','middle').text('Batas spesifikasi ±'+N(R.meter_spec.value)+R.meter_spec.unit);
for(var t=-lim;t<=lim;t++){svg.append('text').attr('x',x(t)).attr('y',H-8).attr('text-anchor','middle').text((t>0?'+':t<0?'−':'')+Math.abs(t)+'%');}
svg.append('line').attr('x1',x(0)).attr('x2',x(0)).attr('y1',m.t-8).attr('y2',m.t+rows.length*rh).attr('stroke','var(--cds-chart-axis,#94a3b8)');
var T=tip(el);
var g=svg.selectAll('g.r').data(rows).join('g').attr('class','r');
g.append('text').attr('class','ew-strong').attr('x',function(){return m.l+2;}).attr('y',function(d,i){return m.t+i*rh+10;}).text(function(d){return d.condition+' · '+N(d.flow_lpm)+' L/menit';});
g.append('rect').attr('x',function(d){return Math.min(x(0),x(+d.error_pct));}).attr('width',function(d){return Math.abs(x(+d.error_pct)-x(0));}).attr('y',function(d,i){return m.t+i*rh+18;}).attr('height',20).attr('rx',7).attr('fill',function(d){return Math.abs(+d.error_pct)>spec?'#c66b3d':'#708f4c';});
g.append('text').attr('class','ew-strong').attr('x',function(d){return +d.error_pct<0?x(+d.error_pct)-6:x(+d.error_pct)+6;}).attr('y',function(d,i){return m.t+i*rh+33;}).attr('text-anchor',function(d){return +d.error_pct<0?'end':'start';}).text(function(d){return sgn(d.error_pct)+'%';});
var hit=g.append('rect').attr('x',m.l).attr('width',W-m.l-m.r).attr('y',function(d,i){return m.t+i*rh;}).attr('height',rh).attr('fill','transparent');
hook(hit,T,function(d){return [d.condition+' · '+N(d.flow_lpm)+' L/menit','Acuan '+N(d.vref_l)+' L · terbaca '+N(d.vmeter_l)+' L','Galat '+sgn(d.error_pct)+'%'];});
});

dash.draw('pdr',function(el){
if(wait(el,['link']))return;var L=by(rowsOf('link'));el.replaceChildren();
var S=176,v=+L.pdr.value;
var svg=d3.select(el).append('svg').attr('viewBox','0 0 '+S+' '+S).attr('width',S).attr('height',S).style('margin','0 auto').attr('role','img').attr('aria-label','Packet delivery ratio '+N(L.pdr.value)+' persen, '+N(L.received.value)+' dari '+N(L.sent.value)+' paket.');
var g=svg.append('defs').append('linearGradient').attr('id','ew-pg').attr('x1',0).attr('x2',1).attr('y1',0).attr('y2',1);g.append('stop').attr('offset','0%').attr('stop-color','#8db56e');g.append('stop').attr('offset','100%').attr('stop-color','#1b6f77');
var arc=d3.arc().innerRadius(60).outerRadius(78).cornerRadius(9).startAngle(0);
var c=svg.append('g').attr('transform','translate('+S/2+','+S/2+')');
c.append('path').attr('d',arc({endAngle:Math.PI*2})).attr('fill','rgba(96,108,56,.22)');
c.append('path').attr('d',arc({endAngle:Math.PI*2*v/100})).attr('fill','url(#ew-pg)');
c.append('text').attr('class','ew-strong').attr('text-anchor','middle').attr('y',6).style('font-size','28px').text(N(L.pdr.value)+'%');
c.append('text').attr('text-anchor','middle').attr('y',26).text('paket sampai');
});

dash.draw('linkfacts',function(el){if(wait(el,['link']))return;el.replaceChildren();var L=by(rowsOf('link')),root=d3.select(el);['sent','received','rssi_mean','rssi_min'].forEach(function(k){var r=L[k],w='key='+k;var row=root.append('div').attr('class','ew-fact');mk(row,'span','',r.label,'link','label',w);var b=row.append('b');mk(b,'span','',N(r.value),'link','value',w);b.append('span').text(' ');mk(b,'span','ew-u',r.unit,'link','unit',w);});});

dash.draw('battery',function(el){
if(wait(el,['link']))return;var L=by(rowsOf('link'));el.replaceChildren();
var W=Math.max(300,el.clientWidth),H=96,m={l:14,r:14};
var x=d3.scaleLinear([3.2,4.2],[m.l,W-m.r]);
var svg=d3.select(el).append('svg').attr('viewBox','0 0 '+W+' '+H).attr('width','100%').attr('height',H).attr('role','img').attr('aria-label','Tegangan baterai berkisar '+N(L.batt_min.value)+' sampai '+N(L.batt_max.value)+' volt, di atas batas node fault '+N(L.batt_fault.value)+' volt.');
svg.append('rect').attr('x',m.l).attr('width',W-m.l-m.r).attr('y',34).attr('height',18).attr('rx',9).attr('fill','rgba(96,108,56,.22)');
svg.append('rect').attr('x',x(+L.batt_min.value)).attr('width',x(+L.batt_max.value)-x(+L.batt_min.value)).attr('y',34).attr('height',18).attr('rx',9).attr('fill','#708f4c');
var xf=x(+L.batt_fault.value);
svg.append('line').attr('x1',xf).attr('x2',xf).attr('y1',26).attr('y2',60).attr('stroke','#b5412b').attr('stroke-width',2).attr('stroke-dasharray','4 3');
svg.append('text').attr('x',xf+6).attr('y',20).text('Batas NODE FAULT '+N(L.batt_fault.value)+' V');
svg.append('text').attr('class','ew-strong').attr('x',x(+L.batt_min.value)).attr('y',76).attr('text-anchor','middle').text(N(L.batt_min.value)+' V');
svg.append('text').attr('class','ew-strong').attr('x',x(+L.batt_max.value)).attr('y',76).attr('text-anchor','middle').text(N(L.batt_max.value)+' V');
[3.2,3.6,4.0].forEach(function(t){svg.append('text').attr('x',x(t)).attr('y',92).attr('text-anchor','middle').style('font-size','10px').text(nf(1).format(t));});
});

dash.draw('energy',function(el){
if(wait(el,['energy']))return;var E=by(rowsOf('energy'));el.replaceChildren();
var mx=+E.solar.value*1.08,root=d3.select(el);
[['load','ew-fb'],['solar','ew-ft']].forEach(function(c){var r=E[c[0]],w='key='+c[0];var box=root.append('div').attr('class','ew-pair');var h=box.append('div').attr('class','ew-pair-h');mk(h,'span','',r.label,'energy','label',w);var vv=h.append('span');mk(vv,'b','',N(r.value),'energy','value',w);vv.append('span').text(' ');mk(vv,'span','ew-u',r.unit,'energy','unit',w);var tr=box.append('div').attr('class','ew-track');tr.append('div').attr('class','ew-fill '+c[1]).style('width',(+r.value/mx*100)+'%');box.append('p').attr('class','ew-cap').text(r.note);});
});

dash.draw('mah',function(el){
if(wait(el,['mahshare','etotal','energy_budget']))return;
var rows=valOf('mahshare'),tot=valOf('etotal'),src=rowsOf('energy_budget');el.replaceChildren();
var root=d3.select(el),st=root.append('div').attr('class','ew-stack');
var cols=['#217b78','#708f4c'];
rows.forEach(function(r,i){st.append('div').style('width',r.share+'%').style('background',cols[i%2]).style('min-width','6px').style('border-radius','6px');});
var lg=root.append('div').attr('class','ew-lg2');
rows.forEach(function(r,i){var d=lg.append('div');d.append('i').style('background',cols[i%2]);d.append('span').text(r.condition);var b=d.append('b');mk(b,'span','',N(r.mah),'mahshare','mah','key='+r.key);b.append('span').text(' mAh/hari · ');mk(b,'span','',N(r.share),'mahshare','share','key='+r.key);b.append('span').text('%');});
var tt=root.append('p').attr('class','ew-cap');tt.append('span').text('Total ');mk(tt,'b','',N(tot),'etotal');tt.append('span').text(' mAh/hari');
});

dash.draw('alerts',function(el){if(wait(el,['alerts']))return;el.replaceChildren();var root=d3.select(el);rowsOf('alerts').forEach(function(r){var w='status='+r.status;var row=root.append('div').attr('class','ew-alert');mk(row,'span','ew-badge',r.status,'alerts','status',w).attr('data-st',r.status);var c=row.append('div').attr('class','ew-alert-c');mk(c,'div','ew-cond',idd(r.condition),'alerts','condition',w);mk(c,'div','ew-act','→ '+r.action,'alerts','action',w);if(r.count!=null&&r.count!==''){var cn=row.append('div').attr('class','ew-cnt');mk(cn,'b','',N(r.count),'alerts','count',w);cn.append('span').text(' kejadian');}});});

dash.draw('events',function(el){if(wait(el,['events']))return;el.replaceChildren();var root=d3.select(el),p=d3.utcParse('%Y-%m-%d');rowsOf('events').slice().sort(function(a,b){return a.date<b.date?-1:1;}).forEach(function(r){var w='date='+r.date;var row=root.append('div').attr('class','ew-ev');mk(row,'span','ew-d',MON.format(p(r.date)),'events','date',w);mk(row,'span','ew-badge',r.status,'events','status',w).attr('data-st',r.status);mk(row,'span','ew-t',idd(r.detail),'events','detail',w);});});

dash.draw('mnf',function(el){
if(wait(el,['mnf']))return;var M=by(rowsOf('mnf'));el.replaceChildren();
var W=Math.max(300,el.clientWidth),H=116,m={l:14,r:14};
var lo=14,hi=19,x=d3.scaleLinear([lo,hi],[m.l,W-m.r]);
var b=+M.baseline.value,sd=+M.sd.value,pk=+M.peak.value,th=+M.threshold.value;
var svg=d3.select(el).append('svg').attr('viewBox','0 0 '+W+' '+H).attr('width','100%').attr('height',H).attr('role','img').attr('aria-label','Aliran malam: rerata dasar '+N(M.baseline.value)+', tertinggi '+N(M.peak.value)+', ambang kebocoran '+N(M.threshold.value)+' liter per menit. Tertinggi masih di bawah ambang.');
svg.append('rect').attr('x',x(lo)).attr('width',x(th)-x(lo)).attr('y',34).attr('height',26).attr('rx',8).attr('fill','rgba(112,143,76,.16)');
svg.append('rect').attr('x',x(th)).attr('width',x(hi)-x(th)).attr('y',34).attr('height',26).attr('rx',8).attr('fill','rgba(181,65,43,.16)');
svg.append('rect').attr('x',x(b-sd)).attr('width',x(b+sd)-x(b-sd)).attr('y',40).attr('height',14).attr('rx',7).attr('fill','#708f4c');
svg.append('line').attr('x1',x(th)).attr('x2',x(th)).attr('y1',28).attr('y2',66).attr('stroke','#b5412b').attr('stroke-width',2).attr('stroke-dasharray','4 3');
svg.append('circle').attr('cx',x(pk)).attr('cy',47).attr('r',8).attr('fill','#c66b3d').attr('stroke','var(--color-panel)').attr('stroke-width',2.5);
svg.append('text').attr('class','ew-strong').attr('x',x(pk)).attr('y',22).attr('text-anchor','middle').text('Tertinggi '+N(M.peak.value));
svg.append('text').attr('x',x(th)+6).attr('y',22).style('fill','#a83a24').text('Ambang '+N(M.threshold.value));
svg.append('text').attr('class','ew-strong').attr('x',x(b)).attr('y',82).attr('text-anchor','middle').text('Dasar '+N(M.baseline.value)+' ± '+N(M.sd.value));
for(var t=lo;t<=hi;t++){svg.append('text').attr('x',x(t)).attr('y',108).attr('text-anchor','middle').style('font-size','10px').text(t);}
});
})();


    INST.start();
    return INST;
  }

  var inst = null, token = 0;
  window.PageDashboard = {
    render: function (el) {
      this.destroy();
      var my = ++token;
      el.innerHTML = '<div class="page dash"><div class="wrap"><div id="ecowater" class="ew-mount"></div></div></div>';
      var root = el.querySelector('#ecowater');
      root.innerHTML = MARKUP;
      loadFonts();
      loadD3().then(function (ok) {
        if (my !== token) return;
        if (!ok) { root.textContent = 'd3 gagal dimuat (js/vendor/d3.min.js).'; return; }
        inst = boot(root);
      });
    },
    destroy: function () {
      token++;
      if (inst) { try { inst.destroy(); } catch (e) { } inst = null; }
    }
  };
})();
