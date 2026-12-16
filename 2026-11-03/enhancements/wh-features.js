/* ==========================================================================
   WebHoster.co.id — Static Progressive Enhancement Suite
   Features:
     1. Light / Dark Mode Switcher (auto OS detection + localStorage)
     2. Floating Quick Bar (Reading Progress + Back-to-Top + WA Quick Menu)
     3. Pricing Duration Simulator (1-3 Years) & Package Comparison Modal
     4. Template Wishlist (localStorage + Drawer) & Offline QR Code Preview
   Preserves 100% of existing copy, Next.js chunks, and backend behavior.
   ========================================================================== */
(function () {
  "use strict";

  if (window.__WH_ENHANCEMENTS_LOADED__) return;
  window.__WH_ENHANCEMENTS_LOADED__ = true;

  // Self-heal stale localStorage caches whenever curated catalog version updates
  var CATALOG_VER = "v24-26real";
  try {
    if (localStorage.getItem("wh_catalog_ver") !== CATALOG_VER) {
      localStorage.removeItem("wh_templates_catalog");
      localStorage.removeItem("wh_portfolio_showcase");
      localStorage.setItem("wh_catalog_ver", CATALOG_VER);
    }
    ["wh_portfolio_showcase", "wh_templates_catalog"].forEach(function (k) {
      var raw = localStorage.getItem(k);
      if (raw && raw.replace(/\s+/g, "") === "[]") localStorage.removeItem(k);
    });
  } catch (e) {}

  var WA_PHONE = "6281391123841";
  var WA_DISPLAY = "0813-9112-3841";
  var SB_URL = "https://gmbidiflxypbsxnbicns.supabase.co";
  var SB_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdtYmlkaWZseHlwYnN4bmJpY25zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA1NDQyODUsImV4cCI6MjEwNjEyMDI4NX0.zu29RzlcZI7EH3sFsAIJRwS13b6O8NPGw787DZn8zBs";
  var THEME_KEY = "wh_theme";
  var FAV_KEY = "wh_favorite_templates";

  // --------------------------------------------------------------------------
  // Verbatim Lucide SVG Icons (stroke: currentColor, zero emojis)
  // --------------------------------------------------------------------------
  var ICONS = {
    sun: '<svg class="wh-ico-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>',
    moon: '<svg class="wh-ico-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"></path></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>',
    compare: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M9 3v18"></path><path d="M15 3v18"></path><path d="M3 9h18"></path><path d="M3 15h18"></path></svg>',
    qr: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="5" height="5" x="3" y="3" rx="1"></rect><rect width="5" height="5" x="16" y="3" rx="1"></rect><rect width="5" height="5" x="3" y="16" rx="1"></rect><path d="M21 16h-3a2 2 0 0 0-2 2v3"></path><path d="M21 21v.01"></path><path d="M12 7v3a2 2 0 0 1-2 2H7"></path><path d="M3 12h.01"></path><path d="M12 3h.01"></path><path d="M12 16v.01"></path><path d="M16 12h1"></path><path d="M21 12v.01"></path><path d="M12 21v-1"></path></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>',
    external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>',
    search: '<svg class="wh-search-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>',
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
    car: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path><circle cx="7" cy="17" r="2"></circle><path d="M9 17h6"></path><circle cx="17" cy="17" r="2"></circle></svg>',
    building: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path><path d="M10 6h4"></path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M10 18h4"></path></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
    compass: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>',
    utensils: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path></svg>',
    heartPulse: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"></path></svg>',
    layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"></path><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"></path><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"></path></svg>',
    grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="14" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"></path><path d="M3 12h18"></path><path d="M3 18h18"></path></svg>',
    sparkles: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path><path d="M20 3v4"></path><path d="M22 5h-4"></path><path d="M4 17v2"></path><path d="M5 18H3"></path></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>',
    monitor: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"></rect><line x1="8" x2="16" y1="21" y2="21"></line><line x1="12" x2="12" y1="17" y2="21"></line></svg>',
    tablet: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"></rect><line x1="12" x2="12.01" y1="18" y2="18"></line></svg>',
    smartphone: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect><path d="M12 18h.01"></path></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"></path><path d="M7 7h.01"></path></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg>'
  };

  // --------------------------------------------------------------------------
  // Minimal Offline ISO/IEC 18004 QR Code Generator (Byte Mode, ECC Level L, V1-V10)
  // --------------------------------------------------------------------------
  var QR = (function () {
    // Version capacity (bytes) & RS block layout for ECC Level L (versions 1..10)
    // [totalCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignCenters]
    var VER = [
      null,
      [26, 7, 1, 19, 0, 0, []],
      [44, 10, 1, 34, 0, 0, [6, 18]],
      [70, 15, 1, 55, 0, 0, [6, 22]],
      [100, 20, 1, 80, 0, 0, [6, 26]],
      [134, 26, 1, 108, 0, 0, [6, 30]],
      [172, 18, 2, 68, 0, 0, [6, 34]],
      [196, 20, 2, 78, 0, 0, [6, 22, 38]],
      [242, 24, 2, 97, 0, 0, [6, 24, 42]],
      [292, 30, 2, 116, 0, 0, [6, 26, 46]],
      [346, 18, 2, 68, 2, 69, [6, 28, 50]]
    ];

    var GF_EXP = null;
    var GF_LOG = null;
    function ensureGf() {
      if (GF_EXP) return;
      GF_EXP = new Array(512);
      GF_LOG = new Array(256);
      var x = 1;
      for (var i = 0; i < 255; i++) {
        GF_EXP[i] = x;
        GF_LOG[x] = i;
        x <<= 1;
        if (x & 256) x ^= 0x11d;
      }
      for (var j = 255; j < 512; j++) GF_EXP[j] = GF_EXP[j - 255];
    }

    function gfMul(a, b) {
      return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
    }

    function rsGenerator(degree) {
      var poly = [1];
      for (var i = 0; i < degree; i++) {
        var next = new Array(poly.length + 1).fill(0);
        var root = GF_EXP[i];
        for (var j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], root);
        }
        poly = next;
      }
      return poly;
    }

    function rsEncode(data, ecLen) {
      var gen = rsGenerator(ecLen);
      var msg = data.slice();
      for (var i = 0; i < ecLen; i++) msg.push(0);
      for (var j = 0; j < data.length; j++) {
        var coef = msg[j];
        if (coef !== 0) {
          for (var k = 0; k < gen.length; k++) {
            msg[j + k] ^= gfMul(gen[k], coef);
          }
        }
      }
      return msg.slice(data.length);
    }

    function bchFormat(data5) {
      var d = data5 << 10;
      var poly = 0x537;
      for (var i = 4; i >= 0; i--) {
        if ((d >> (i + 10)) & 1) d ^= poly << i;
      }
      return ((data5 << 10) | d) ^ 0x5412;
    }

    function bchVersion(ver) {
      var d = ver << 12;
      var poly = 0x1f25;
      for (var i = 5; i >= 0; i--) {
        if ((d >> (i + 12)) & 1) d ^= poly << i;
      }
      return (ver << 12) | d;
    }

    function toUtf8Bytes(str) {
      var out = [];
      for (var i = 0; i < str.length; i++) {
        var c = str.charCodeAt(i);
        if (c < 128) out.push(c);
        else if (c < 2048) {
          out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
        } else {
          out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
        }
      }
      return out;
    }

    function makeMatrix(text) {
      ensureGf();
      var bytes = toUtf8Bytes(text);
      var v = 1;
      for (; v < VER.length; v++) {
        var info = VER[v];
        var dataCap = info[2] * info[3] + info[4] * info[5];
        var headerBits = 4 + (v < 10 ? 8 : 16);
        if (Math.ceil((headerBits + bytes.length * 8) / 8) <= dataCap) break;
      }
      if (v >= VER.length) {
        bytes = bytes.slice(0, 260);
        v = 10;
      }
      var cfg = VER[v];
      var ecLen = cfg[1], g1B = cfg[2], g1D = cfg[3], g2B = cfg[4], g2D = cfg[5], aligns = cfg[6];
      var totalData = g1B * g1D + g2B * g2D;

      var bits = [];
      function pushBits(val, len) {
        for (var i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
      }
      pushBits(4, 4); // Byte mode
      pushBits(bytes.length, v < 10 ? 8 : 16);
      for (var b = 0; b < bytes.length; b++) pushBits(bytes[b], 8);
      var term = Math.min(4, totalData * 8 - bits.length);
      pushBits(0, term);
      while (bits.length % 8 !== 0) bits.push(0);
      var codewords = [];
      for (var p = 0; p < bits.length; p += 8) {
        var byteVal = 0;
        for (var q = 0; q < 8; q++) byteVal = (byteVal << 1) | bits[p + q];
        codewords.push(byteVal);
      }
      var pad = [0xec, 0x11], pi = 0;
      while (codewords.length < totalData) {
        codewords.push(pad[pi % 2]);
        pi++;
      }

      var dataBlocks = [], ecBlocks = [], offset = 0;
      for (var i1 = 0; i1 < g1B; i1++) {
        var db1 = codewords.slice(offset, offset + g1D);
        offset += g1D;
        dataBlocks.push(db1);
        ecBlocks.push(rsEncode(db1, ecLen));
      }
      for (var i2 = 0; i2 < g2B; i2++) {
        var db2 = codewords.slice(offset, offset + g2D);
        offset += g2D;
        dataBlocks.push(db2);
        ecBlocks.push(rsEncode(db2, ecLen));
      }

      var finalCW = [];
      var maxD = Math.max(g1D, g2D);
      for (var di = 0; di < maxD; di++) {
        for (var bi = 0; bi < dataBlocks.length; bi++) {
          if (di < dataBlocks[bi].length) finalCW.push(dataBlocks[bi][di]);
        }
      }
      for (var ei = 0; ei < ecLen; ei++) {
        for (var bj = 0; bj < ecBlocks.length; bj++) {
          finalCW.push(ecBlocks[bj][ei]);
        }
      }

      var size = v * 4 + 17;
      var mod = [], func = [];
      for (var r = 0; r < size; r++) {
        mod.push(new Array(size).fill(0));
        func.push(new Array(size).fill(false));
      }

      function setFunc(rr, cc, val) {
        if (rr >= 0 && rr < size && cc >= 0 && cc < size) {
          mod[rr][cc] = val ? 1 : 0;
          func[rr][cc] = true;
        }
      }

      function drawFinder(tr, tc) {
        for (var dr = -1; dr <= 7; dr++) {
          for (var dc = -1; dc <= 7; dc++) {
            var rr = tr + dr, cc = tc + dc;
            if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
            var inside = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            var dark = inside && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
            setFunc(rr, cc, dark);
          }
        }
      }
      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);

      for (var ti = 8; ti < size - 8; ti++) {
        setFunc(6, ti, ti % 2 === 0);
        setFunc(ti, 6, ti % 2 === 0);
      }

      for (var ai = 0; ai < aligns.length; ai++) {
        for (var aj = 0; aj < aligns.length; aj++) {
          var ar = aligns[ai], ac = aligns[aj];
          if ((ar === 6 && ac === 6) || (ar === 6 && ac === size - 7) || (ar === size - 7 && ac === 6)) continue;
          for (var dr2 = -2; dr2 <= 2; dr2++) {
            for (var dc2 = -2; dc2 <= 2; dc2++) {
              setFunc(ar + dr2, ac + dc2, Math.max(Math.abs(dr2), Math.abs(dc2)) !== 1);
            }
          }
        }
      }

      // Reserve format areas + dark module
      for (var fi = 0; fi <= 8; fi++) {
        if (fi !== 6) {
          setFunc(8, fi, 0);
          setFunc(fi, 8, 0);
        }
      }
      for (var fj = 0; fj < 8; fj++) setFunc(8, size - 1 - fj, 0);
      for (var fk = 0; fk < 7; fk++) setFunc(size - 1 - fk, 8, 0);
      setFunc(size - 8, 8, 1);

      // Version info (v >= 7)
      if (v >= 7) {
        var vBits = bchVersion(v);
        for (var vi = 0; vi < 18; vi++) {
          var bit = (vBits >> vi) & 1;
          var vr = Math.floor(vi / 3);
          var vc = size - 11 + (vi % 3);
          setFunc(vr, vc, bit);
          setFunc(vc, vr, bit);
        }
      }

      // Place data bits in zigzag
      var bitIdx = 0;
      var totalBits = finalCW.length * 8;
      var upward = true;
      for (var col = size - 1; col >= 1; col -= 2) {
        if (col === 6) col--;
        for (var step = 0; step < size; step++) {
          var row = upward ? size - 1 - step : step;
          for (var cOff = 0; cOff < 2; cOff++) {
            var cc2 = col - cOff;
            if (!func[row][cc2]) {
              var bitVal = 0;
              if (bitIdx < totalBits) {
                bitVal = (finalCW[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
                bitIdx++;
              }
              mod[row][cc2] = bitVal;
            }
          }
        }
        upward = !upward;
      }

      function maskCond(m, r, c) {
        switch (m) {
          case 0: return (r + c) % 2 === 0;
          case 1: return r % 2 === 0;
          case 2: return c % 3 === 0;
          case 3: return (r + c) % 3 === 0;
          case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
          case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
          case 6: return (((r * c) % 2 + (r * c) % 3) % 2) === 0;
          default: return (((r + c) % 2 + (r * c) % 3) % 2) === 0;
        }
      }

      function applyFormat(grid, mask) {
        // ECC Level L = 01
        var fmt = bchFormat((1 << 3) | mask);
        for (var i = 0; i < 6; i++) grid[8][i] = (fmt >> (14 - i)) & 1;
        grid[8][7] = (fmt >> 8) & 1;
        grid[8][8] = (fmt >> 7) & 1;
        grid[7][8] = (fmt >> 6) & 1;
        for (var j = 0; j < 6; j++) grid[5 - j][8] = (fmt >> (5 - j)) & 1;

        for (var k = 0; k < 7; k++) grid[size - 1 - k][8] = (fmt >> (14 - k)) & 1;
        for (var l = 0; l < 8; l++) grid[8][size - 8 + l] = (fmt >> (7 - l)) & 1;
      }

      function score(grid) {
        var pen = 0, dark = 0;
        for (var r = 0; r < size; r++) {
          var runR = 1, runC = 1;
          for (var c = 0; c < size; c++) {
            if (grid[r][c]) dark++;
            if (c > 0) {
              if (grid[r][c] === grid[r][c - 1]) runR++;
              else { if (runR >= 5) pen += runR - 2; runR = 1; }
              if (grid[c][r] === grid[c - 1][r]) runC++;
              else { if (runC >= 5) pen += runC - 2; runC = 1; }
            }
            if (r > 0 && c > 0 && grid[r][c] === grid[r - 1][c] && grid[r][c] === grid[r][c - 1] && grid[r][c] === grid[r - 1][c - 1]) {
              pen += 3;
            }
          }
          if (runR >= 5) pen += runR - 2;
          if (runC >= 5) pen += runC - 2;
        }
        var ratio = Math.abs((dark * 100) / (size * size) - 50);
        pen += Math.floor(ratio / 5) * 10;
        return pen;
      }

      var bestGrid = null, bestPen = Infinity;
      for (var m = 0; m < 8; m++) {
        var g = mod.map(function (row, rr) {
          return row.map(function (val, cc) {
            return !func[rr][cc] && maskCond(m, rr, cc) ? val ^ 1 : val;
          });
        });
        applyFormat(g, m);
        var sc = score(g);
        if (sc < bestPen) {
          bestPen = sc;
          bestGrid = g;
        }
      }
      return bestGrid;
    }

    function toSvg(text) {
      var g = makeMatrix(text);
      var n = g.length;
      var q = 4;
      var dim = n + q * 2;
      var parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + dim + ' ' + dim + '" shape-rendering="crispEdges" role="img" aria-label="QR Code Preview">'];
      parts.push('<rect width="' + dim + '" height="' + dim + '" fill="#FFFFFF"/>');
      var d = [];
      for (var r = 0; r < n; r++) {
        for (var c = 0; c < n; c++) {
          if (g[r][c]) d.push("M" + (c + q) + "," + (r + q) + "h1v1h-1z");
        }
      }
      parts.push('<path d="' + d.join("") + '" fill="#090C10"/>');
      parts.push("</svg>");
      return parts.join("");
    }

    return { toSvg: toSvg };
  })();

  // --------------------------------------------------------------------------
  // Helpers: Toast, Storage, Formatting, Focus/Escape Modal Control
  // --------------------------------------------------------------------------
  var toastEl = null;
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "wh-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("wh-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("wh-show");
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || "Berhasil disalin");
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast(successMsg || "Berhasil disalin"); }
    catch (e) { showToast("Gagal menyalin"); }
    document.body.removeChild(ta);
  }

  function formatIDR(num) {
    return "Rp " + Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function parseIDR(str) {
    if (!str) return 0;
    var m = str.match(/Rp\s*([0-9.\s]+)/i);
    if (!m) return 0;
    var digits = m[1].replace(/[^\d]/g, "");
    return parseInt(digits, 10) || 0;
  }

  function slugify(str) {
    return String(str || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function isPreviewRoute() {
    return window.location.pathname.indexOf("/templates/preview") === 0;
  }

  function isHargaRoute() {
    return window.location.pathname.indexOf("/harga") === 0;
  }

  function isAdminRoute() {
    var p = window.location.pathname;
    return p.indexOf("/wh-panel") === 0 || p.indexOf("/wh-auth") === 0 || p.indexOf("/admin") === 0;
  }

  // --------------------------------------------------------------------------
  // FEATURE 1: Theme Engine (Light / Dark Mode + OS Auto-Detection)
  // --------------------------------------------------------------------------
  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function applyTheme(theme, persist, announce) {
    var html = document.documentElement;
    var already = html.getAttribute("data-theme") === theme;
    if (announce) {
      html.classList.add("wh-theme-transitioning");
      setTimeout(function () { html.classList.remove("wh-theme-transitioning"); }, 280);
    }
    if (!already) {
      html.setAttribute("data-theme", theme);
    }
    html.style.colorScheme = theme;
    html.style.backgroundColor = theme === "light" ? "#F8FAFC" : "#0B1120";
    if (window.__WH_FOUC_SHEET__ && document.adoptedStyleSheets) {
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter(function (s) {
        return s !== window.__WH_FOUC_SHEET__;
      });
      window.__WH_FOUC_SHEET__ = null;
    }
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
    syncThemeButtons(theme);
    if (announce) {
      showToast(theme === "light" ? "Mode Terang aktif" : "Mode Gelap aktif");
    }
  }

  function toggleTheme(ev) {
    var cur = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    var next = cur === "light" ? "dark" : "light";

    if (document.startViewTransition && !prefersReducedMotion()) {
      var x = window.innerWidth - 48;
      var y = 36;
      if (ev && ev.currentTarget && ev.currentTarget.getBoundingClientRect) {
        var r = ev.currentTarget.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          x = r.left + r.width / 2;
          y = r.top + r.height / 2;
        }
      } else if (ev && typeof ev.clientX === "number" && (ev.clientX || ev.clientY)) {
        x = ev.clientX;
        y = ev.clientY;
      }
      var maxR = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      try {
        var vt = document.startViewTransition(function () {
          applyTheme(next, true, false);
        });
        vt.ready.then(function () {
          document.documentElement.animate(
            {
              clipPath: [
                "circle(0px at " + x.toFixed(1) + "px " + y.toFixed(1) + "px)",
                "circle(" + Math.ceil(maxR) + "px at " + x.toFixed(1) + "px " + y.toFixed(1) + "px)"
              ]
            },
            {
              duration: 540,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)"
            }
          );
        }).catch(function () {});
        showToast(next === "light" ? "Mode Terang aktif" : "Mode Gelap aktif");
        return;
      } catch (err) {
        // Fall back to standard theme transition below
      }
    }

    applyTheme(next, true, true);
  }

  function syncThemeButtons(theme) {
    var isLight = theme === "light";
    var pressed = String(isLight);
    var label = isLight ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang";
    var title = isLight ? "Mode Gelap" : "Mode Terang";
    var btns = document.querySelectorAll(".wh-theme-btn");
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].getAttribute("aria-pressed") !== pressed) btns[i].setAttribute("aria-pressed", pressed);
      if (btns[i].getAttribute("aria-label") !== label) btns[i].setAttribute("aria-label", label);
      if (btns[i].getAttribute("title") !== title) btns[i].setAttribute("title", title);
    }
  }

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: light)");
    var onOsChange = function (e) {
      try {
        if (!localStorage.getItem(THEME_KEY)) {
          applyTheme(e.matches ? "light" : "dark", false, false);
        }
      } catch (err) {}
    };
    if (mq.addEventListener) mq.addEventListener("change", onOsChange);
    else if (mq.addListener) mq.addListener(onOsChange);
  }

  // --------------------------------------------------------------------------
  // FEATURE 4A: Wishlist Store & Drawer
  // --------------------------------------------------------------------------
  function getFavorites() {
    try {
      var raw = localStorage.getItem(FAV_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  }

  function saveFavorites(list) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (e) {}
    syncFavoriteUI();
  }

  function isFavorited(key) {
    return getFavorites().some(function (item) { return item.key === key; });
  }

  function toggleFavorite(item) {
    var list = getFavorites();
    var idx = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i].key === item.key) { idx = i; break; }
    }
    if (idx >= 0) {
      list.splice(idx, 1);
      saveFavorites(list);
      showToast('"' + item.name + '" dihapus dari Favorit');
      return false;
    } else {
      list.unshift(item);
      saveFavorites(list);
      showToast('"' + item.name + '" disimpan ke Favorit');
      return true;
    }
  }

  function syncFavoriteUI() {
    var list = getFavorites();
    var count = list.length;
    if (count === 0 && !document.querySelector('.wh-fav-btn[aria-pressed="true"], .wh-fav-inline[aria-pressed="true"], .wh-fav-badge[data-empty="false"]')) {
      if (favDrawerOverlay && favDrawerOverlay.classList.contains("wh-open")) {
        renderFavDrawerBody();
      }
      return;
    }
    var countStr = String(count);
    var emptyStr = count === 0 ? "true" : "false";
    var badges = document.querySelectorAll(".wh-fav-badge");
    for (var i = 0; i < badges.length; i++) {
      if (badges[i].textContent !== countStr) badges[i].textContent = countStr;
      if (badges[i].getAttribute("data-empty") !== emptyStr) badges[i].setAttribute("data-empty", emptyStr);
    }
    var hearts = document.querySelectorAll(".wh-fav-btn, .wh-fav-inline");
    for (var j = 0; j < hearts.length; j++) {
      var k = hearts[j].getAttribute("data-fav-key");
      var active = isFavorited(k);
      var activeStr = String(active);
      if (hearts[j].getAttribute("aria-pressed") !== activeStr) {
        hearts[j].setAttribute("aria-pressed", activeStr);
        hearts[j].setAttribute("aria-label", active ? "Hapus dari Favorit" : "Simpan ke Favorit");
        hearts[j].setAttribute("title", active ? "Tersimpan di Favorit" : "Simpan ke Favorit");
        var txtSpan = hearts[j].querySelector(".wh-fav-inline-txt");
        if (txtSpan) {
          var nextTxt = active ? "Tersimpan di Favorit" : "Simpan ke Favorit";
          if (txtSpan.textContent !== nextTxt) txtSpan.textContent = nextTxt;
        }
      }
    }
    if (favDrawerOverlay && favDrawerOverlay.classList.contains("wh-open")) {
      renderFavDrawerBody();
    }
  }

  // Shared Modal / Drawer Overlay Management
  var favDrawerOverlay = null;
  var qrModalOverlay = null;
  var cmpModalOverlay = null;
  var portSpecOverlay = null;
  var wizModalOverlay = null;
  var cmdModalOverlay = null;

  function closeAllOverlays() {
    [favDrawerOverlay, qrModalOverlay, cmpModalOverlay, portSpecOverlay, wizModalOverlay, cmdModalOverlay, mobDrawerEl, legalOverlayEl].forEach(function (ov) {
      if (ov) ov.classList.remove("wh-open");
    });
    var specIframe = document.getElementById("wh-spec-iframe");
    if (specIframe) specIframe.src = "about:blank";
    document.body.style.overflow = "";
  }

  // Graceful broken-image fallback (prevents ugly broken icon if offline/blocked)
  document.addEventListener("error", function (e) {
    var img = e.target;
    if (!img || img.tagName !== "IMG") return;
    if (img.closest && img.closest("main")) {
      img.classList.add("wh-img-broken");
      if (img.parentElement) img.parentElement.classList.add("wh-img-fallback");
    }
  }, true);

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k" && !isAdminRoute()) {
      e.preventDefault();
      if (cmdModalOverlay && cmdModalOverlay.classList.contains("wh-open")) {
        closeAllOverlays();
      } else {
        openQuickSearchModal();
      }
      return;
    }
    if (e.key === "Escape") {
      closeAllOverlays();
      var pop = document.querySelector(".wh-wa-popover.wh-open");
      if (pop) pop.classList.remove("wh-open");
      var nativeClose = document.querySelector('div.fixed.inset-0.z-50 button[aria-label*="Tutup"]');
      if (nativeClose) nativeClose.click();
    }
  });

  function openFavDrawer() {
    if (!favDrawerOverlay) {
      favDrawerOverlay = document.createElement("div");
      favDrawerOverlay.className = "wh-overlay wh-drawer-overlay";
      favDrawerOverlay.setAttribute("role", "dialog");
      favDrawerOverlay.setAttribute("aria-modal", "true");
      favDrawerOverlay.setAttribute("aria-label", "Template Favorit");

      var drawer = document.createElement("div");
      drawer.className = "wh-drawer";
      drawer.innerHTML =
        '<div class="wh-modal-head">' +
          '<div><h2 class="wh-modal-title">Template Favorit</h2><p class="wh-modal-sub">Tersimpan otomatis di browser Anda</p></div>' +
          '<button type="button" class="wh-close-btn" aria-label="Tutup">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="wh-modal-body" id="wh-fav-drawer-body"></div>' +
        '<div class="wh-drawer-foot" id="wh-fav-drawer-foot"></div>';

      favDrawerOverlay.appendChild(drawer);
      favDrawerOverlay.addEventListener("click", function (ev) {
        if (ev.target === favDrawerOverlay) closeAllOverlays();
      });
      drawer.querySelector(".wh-close-btn").addEventListener("click", closeAllOverlays);
      document.body.appendChild(favDrawerOverlay);
    }
    renderFavDrawerBody();
    favDrawerOverlay.classList.add("wh-open");
    document.body.style.overflow = "hidden";
  }

  function renderFavDrawerBody() {
    var body = document.getElementById("wh-fav-drawer-body");
    var foot = document.getElementById("wh-fav-drawer-foot");
    if (!body || !foot) return;

    var list = getFavorites();
    body.innerHTML = "";
    foot.innerHTML = "";

    if (list.length === 0) {
      var empty = document.createElement("div");
      empty.className = "wh-empty-box";
      empty.innerHTML = ICONS.heart +
        '<p style="font-weight:700;font-size:14px;color:var(--wh-ink);margin:0 0 6px;">Belum ada template favorit</p>' +
        '<p style="font-size:12.5px;margin:0 0 16px;">Klik ikon hati pada kartu template untuk menyimpan dan membandingkan desain pilihan Anda.</p>';
      var goBtn = document.createElement("a");
      goBtn.href = "/portofolio/";
      goBtn.className = "wh-btn-full";
      goBtn.textContent = "Jelajahi Portofolio Desain";
      goBtn.addEventListener("click", closeAllOverlays);
      empty.appendChild(goBtn);
      body.appendChild(empty);
      return;
    }

    var wrap = document.createElement("div");
    wrap.className = "wh-fav-list";

    list.forEach(function (item) {
      var card = document.createElement("div");
      card.className = "wh-fav-card";

      var top = document.createElement("div");
      top.className = "wh-fav-card-top";

      var meta = document.createElement("div");
      var h = document.createElement("h3");
      h.className = "wh-fav-name";
      h.textContent = item.name;
      meta.appendChild(h);
      if (item.category) {
        var cat = document.createElement("span");
        cat.className = "wh-fav-cat";
        cat.textContent = item.category;
        meta.appendChild(cat);
      }

      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "wh-close-btn";
      delBtn.style.width = "30px";
      delBtn.style.height = "30px";
      delBtn.setAttribute("aria-label", "Hapus " + item.name);
      delBtn.innerHTML = ICONS.trash;
      delBtn.addEventListener("click", function () {
        toggleFavorite(item);
      });

      top.appendChild(meta);
      top.appendChild(delBtn);

      var actions = document.createElement("div");
      actions.className = "wh-fav-actions";

      var demoHref = safeHttpUrl(item.demoUrl) || "";
      var previewUrl = demoHref
        ? "/templates/preview/?url=" + encodeURIComponent(demoHref) + "&title=" + encodeURIComponent(item.name) + "&category=" + encodeURIComponent(item.category || "Otomotif")
        : "/portofolio/";

      var aPrev = document.createElement("a");
      aPrev.href = previewUrl;
      aPrev.target = "_blank";
      aPrev.rel = "noopener noreferrer";
      aPrev.className = "wh-btn-mini";
      aPrev.innerHTML = ICONS.external + "<span>Live Demo</span>";
      aPrev.addEventListener("click", closeAllOverlays);

      var btnQr = document.createElement("button");
      btnQr.type = "button";
      btnQr.className = "wh-btn-mini";
      btnQr.innerHTML = ICONS.qr + "<span>QR HP</span>";
      btnQr.addEventListener("click", function () {
        closeAllOverlays();
        openQrModal(item.name, demoHref || previewUrl, window.location.origin + previewUrl);
      });

      var aOrder = document.createElement("a");
      aOrder.href = "/harga/?template=" + encodeURIComponent(item.name) + "#paket-harga";
      aOrder.className = "wh-btn-mini wh-btn-primary";
      aOrder.textContent = "Pilih Paket";
      aOrder.addEventListener("click", closeAllOverlays);

      actions.appendChild(aPrev);
      actions.appendChild(btnQr);
      actions.appendChild(aOrder);

      card.appendChild(top);
      card.appendChild(actions);
      wrap.appendChild(card);
    });

    body.appendChild(wrap);

    var names = list.map(function (x, i) { return (i + 1) + ". " + x.name; }).join("\n");
    var waMsg = "Halo WebHoster.co.id, saya tertarik dengan template favorit saya berikut ini:\n" + names + "\nMohon informasi detail dan rekomendasinya.";
    var waLink = document.createElement("a");
    waLink.href = "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(waMsg);
    waLink.target = "_blank";
    waLink.rel = "noopener noreferrer";
    waLink.className = "wh-btn-full";
    waLink.innerHTML = ICONS.wa + "<span>Tanya Semua Favorit via WA (" + list.length + ")</span>";
    foot.appendChild(waLink);
  }

  // --------------------------------------------------------------------------
  // FEATURE 4B: QR Code Preview Modal (Offline Pure-JS QR SVG)
  // --------------------------------------------------------------------------
  function openQrModal(title, demoUrl, previewPageUrl) {
    if (!qrModalOverlay) {
      qrModalOverlay = document.createElement("div");
      qrModalOverlay.className = "wh-overlay";
      qrModalOverlay.setAttribute("role", "dialog");
      qrModalOverlay.setAttribute("aria-modal", "true");
      qrModalOverlay.setAttribute("aria-label", "QR Code Preview HP");

      var modal = document.createElement("div");
      modal.className = "wh-modal wh-modal-sm";
      modal.innerHTML =
        '<div class="wh-modal-head">' +
          '<div><h2 class="wh-modal-title" id="wh-qr-title">Scan di HP Anda</h2><p class="wh-modal-sub">Arahkan kamera HP untuk membuka preview</p></div>' +
          '<button type="button" class="wh-close-btn" aria-label="Tutup">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="wh-modal-body" id="wh-qr-body"></div>';

      qrModalOverlay.appendChild(modal);
      qrModalOverlay.addEventListener("click", function (ev) {
        if (ev.target === qrModalOverlay) closeAllOverlays();
      });
      modal.querySelector(".wh-close-btn").addEventListener("click", closeAllOverlays);
      document.body.appendChild(qrModalOverlay);
    }

    var safeDemo = demoUrl && demoUrl.indexOf("http") === 0 ? demoUrl : (demoUrl ? "https://" + demoUrl : window.location.href);
    var safePreview = previewPageUrl || window.location.href;
    var activeMode = "demo";

    var titleEl = document.getElementById("wh-qr-title");
    if (titleEl) titleEl.textContent = title ? "QR: " + title : "Scan di HP Anda";

    var body = document.getElementById("wh-qr-body");
    body.innerHTML = "";

    var stage = document.createElement("div");
    stage.className = "wh-qr-stage";

    var seg = document.createElement("div");
    seg.className = "wh-seg-group";
    var btnDemo = document.createElement("button");
    btnDemo.type = "button";
    btnDemo.className = "wh-seg-btn";
    btnDemo.textContent = "URL Demo Langsung";
    var btnPage = document.createElement("button");
    btnPage.type = "button";
    btnPage.className = "wh-seg-btn";
    btnPage.textContent = "Halaman Preview";
    seg.appendChild(btnDemo);
    seg.appendChild(btnPage);

    var frame = document.createElement("div");
    frame.className = "wh-qr-frame";

    var urlBox = document.createElement("div");
    urlBox.className = "wh-qr-url";

    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "wh-btn-full";
    copyBtn.innerHTML = ICONS.copy + "<span>Salin Link</span>";

    function renderMode() {
      var target = activeMode === "demo" ? safeDemo : safePreview;
      btnDemo.setAttribute("aria-pressed", String(activeMode === "demo"));
      btnPage.setAttribute("aria-pressed", String(activeMode === "page"));
      frame.innerHTML = QR.toSvg(target);
      urlBox.textContent = target;
      copyBtn.onclick = function () { copyText(target, "Link berhasil disalin"); };
    }

    btnDemo.addEventListener("click", function () { activeMode = "demo"; renderMode(); });
    btnPage.addEventListener("click", function () { activeMode = "page"; renderMode(); });

    stage.appendChild(seg);
    stage.appendChild(frame);
    stage.appendChild(urlBox);
    stage.appendChild(copyBtn);
    body.appendChild(stage);

    renderMode();
    qrModalOverlay.classList.add("wh-open");
    document.body.style.overflow = "hidden";
  }

  // --------------------------------------------------------------------------
  // MOUNT 1: Navbar Tools (Quick Search, Smart Wizard, Wishlist, Theme Toggle)
  // --------------------------------------------------------------------------
  function buildNavTools(idSuffix) {
    var wrap = document.createElement("div");
    wrap.className = "wh-nav-tools";
    wrap.setAttribute("data-wh-injected", "nav-tools-" + idSuffix);

    if (idSuffix === "mobile") {
      var mobWiz = document.createElement("button");
      mobWiz.type = "button";
      mobWiz.className = "wh-mob-hdr-pill wh-mob-hdr-accent";
      mobWiz.setAttribute("aria-label", "Bantu Pilih Paket");
      mobWiz.innerHTML = ICONS.sparkles + "<span>Bantu Pilih</span>";
      mobWiz.addEventListener("click", openWizardModal);
      wrap.appendChild(mobWiz);

      var mobTheme = document.createElement("button");
      mobTheme.type = "button";
      mobTheme.className = "wh-icon-btn wh-theme-btn wh-mob-theme-btn";
      mobTheme.innerHTML = ICONS.sun + ICONS.moon;
      mobTheme.addEventListener("click", toggleTheme);
      wrap.appendChild(mobTheme);
      return wrap;
    }

    var searchBtn = document.createElement("button");
    searchBtn.type = "button";
    searchBtn.className = "wh-icon-btn wh-search-nav-btn";
    searchBtn.setAttribute("aria-label", "Pencarian Cepat (Ctrl+K)");
    searchBtn.setAttribute("title", "Cari desain, paket, atau halaman (Ctrl+K)");
    searchBtn.innerHTML = ICONS.search;
    searchBtn.addEventListener("click", openQuickSearchModal);
    wrap.appendChild(searchBtn);

    if (idSuffix === "desktop") {
      var wizBtn = document.createElement("button");
      wizBtn.type = "button";
      wizBtn.className = "wh-nav-pill-btn";
      wizBtn.setAttribute("aria-label", "Bantu Pilih Paket & Desain");
      wizBtn.setAttribute("title", "Quiz 15 detik rekomendasi paket & desain");
      wizBtn.innerHTML = ICONS.sparkles + "<span>Bantu Pilih</span>";
      wizBtn.addEventListener("click", openWizardModal);
      wrap.appendChild(wizBtn);
    }

    var favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = "wh-icon-btn wh-fav-nav-btn";
    favBtn.setAttribute("aria-label", "Buka Template Favorit");
    favBtn.setAttribute("title", "Template Favorit");
    favBtn.innerHTML = ICONS.heart + '<span class="wh-badge-count wh-fav-badge" data-empty="true">0</span>';
    favBtn.addEventListener("click", openFavDrawer);

    var themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "wh-icon-btn wh-theme-btn";
    themeBtn.innerHTML = ICONS.sun + ICONS.moon;
    themeBtn.addEventListener("click", toggleTheme);

    wrap.appendChild(favBtn);
    wrap.appendChild(themeBtn);
    return wrap;
  }

  function mountNavbarTools() {
    if (isAdminRoute()) return;
    var header = document.querySelector("header");
    if (!header) return;

    if (isPreviewRoute()) {
      mountPreviewToolbarExtras(header);
      return;
    }

    // Desktop right container (holds Konsultasi button) — reuse pre-rendered tools if present (Zero CLS & zero reflow!)
    if ((window.innerWidth || 1024) >= 768 || !isStaticFastPage()) {
      var desktopSlot = header.querySelector("div.hidden.md\\:flex");
      if (desktopSlot) {
        var existDesk = desktopSlot.querySelector('[data-wh-injected="nav-tools-desktop"]');
        if (!existDesk) {
          desktopSlot.insertBefore(buildNavTools("desktop"), desktopSlot.firstChild);
        } else if (existDesk.getAttribute("data-wh-bound") !== "1") {
          existDesk.setAttribute("data-wh-bound", "1");
          var ds = existDesk.querySelector(".wh-search-nav-btn");
          if (ds) ds.addEventListener("click", openQuickSearchModal);
          var dw = existDesk.querySelector(".wh-nav-pill-btn");
          if (dw) dw.addEventListener("click", openWizardModal);
          var df = existDesk.querySelector(".wh-fav-nav-btn");
          if (df) df.addEventListener("click", openFavDrawer);
          var dt = existDesk.querySelector(".wh-theme-btn");
          if (dt) dt.addEventListener("click", toggleTheme);
        }
      }
    }

    // Mobile right container (holds Toggle Menu hamburger) — bind pre-rendered tools if present (Zero CLS!)
    var mobileSlot = header.querySelector("div.md\\:hidden");
    if (mobileSlot) {
      var existMob = mobileSlot.querySelector('[data-wh-injected="nav-tools-mobile"]');
      if (!existMob) {
        mobileSlot.insertBefore(buildNavTools("mobile"), mobileSlot.firstChild);
      } else if (existMob.getAttribute("data-wh-bound") !== "1") {
        existMob.setAttribute("data-wh-bound", "1");
        var mw = existMob.querySelector(".wh-mob-hdr-accent");
        if (mw) mw.addEventListener("click", openWizardModal);
        var mt = existMob.querySelector(".wh-theme-btn");
        if (mt) mt.addEventListener("click", toggleTheme);
      }
    }

    if ((window.innerWidth || 1024) >= 768 || !isStaticFastPage()) {
      syncThemeButtons(document.documentElement.getAttribute("data-theme") || "dark");
      syncFavoriteUI();
    } else {
      syncThemeButtons(document.documentElement.getAttribute("data-theme") || "dark");
    }
  }

  function mountPreviewToolbarExtras(header) {
    if (header.querySelector('[data-wh-injected="preview-qr-tools"]')) return;
    var rightSlot = header.lastElementChild;
    if (!rightSlot) return;

    var params = new URLSearchParams(window.location.search);
    var demoUrl = params.get("url") || "";
    var title = params.get("title") || "Desain Website";

    var group = document.createElement("div");
    group.className = "wh-nav-tools";
    group.setAttribute("data-wh-injected", "preview-qr-tools");

    var qrBtn = document.createElement("button");
    qrBtn.type = "button";
    qrBtn.className = "wh-pv-btn";
    qrBtn.setAttribute("title", "Scan QR Code untuk lihat di HP");
    qrBtn.innerHTML = ICONS.qr + "<span>QR HP</span>";
    qrBtn.addEventListener("click", function () {
      openQrModal(title, demoUrl, window.location.href);
    });

    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "wh-pv-btn";
    copyBtn.setAttribute("title", "Salin Link Preview");
    copyBtn.innerHTML = ICONS.copy + "<span>Salin</span>";
    copyBtn.addEventListener("click", function () {
      copyText(window.location.href, "Link preview disalin");
    });

    var themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "wh-icon-btn wh-theme-btn";
    themeBtn.style.width = "32px";
    themeBtn.style.height = "32px";
    themeBtn.innerHTML = ICONS.sun + ICONS.moon;
    themeBtn.addEventListener("click", toggleTheme);

    group.appendChild(qrBtn);
    group.appendChild(copyBtn);
    group.appendChild(themeBtn);
    rightSlot.insertBefore(group, rightSlot.firstChild);
    syncThemeButtons(document.documentElement.getAttribute("data-theme") || "dark");

    // Honor ?device=mobile or ?device=tablet deep-link into responsive preview
    var reqDev = (params.get("device") || "").toLowerCase();
    if (reqDev === "mobile" || reqDev === "tablet") {
      setTimeout(function () {
        var btns = header.querySelectorAll("button");
        for (var bi = 0; bi < btns.length; bi++) {
          var meta = ((btns[bi].getAttribute("title") || "") + " " + (btns[bi].getAttribute("aria-label") || "") + " " + (btns[bi].textContent || "")).toLowerCase();
          if ((reqDev === "mobile" && (meta.indexOf("mobile") !== -1 || meta.indexOf("hp") !== -1 || meta.indexOf("phone") !== -1)) ||
              (reqDev === "tablet" && meta.indexOf("tablet") !== -1)) {
            btns[bi].click();
            break;
          }
        }
      }, 280);
    }
  }

  // --------------------------------------------------------------------------
  // MOUNT 2: Floating Quick Bar + Reading Progress Bar
  // --------------------------------------------------------------------------
  var progressFill = null;
  var fabStack = null;
  var topBtn = null;
  var waWrapEl = null;
  var ringCircle = null;
  var ringCircumference = 2 * Math.PI * 22;

  function isKontakRoute() {
    return window.location.pathname.indexOf("/kontak") === 0;
  }

  function isHomeRoute() {
    var p = window.location.pathname;
    return p === "/" || p === "/index.html";
  }

  function mountFloatingBar() {
    if (isAdminRoute() || isPreviewRoute()) {
      if (fabStack) fabStack.style.display = "none";
      var pb = document.querySelector(".wh-progress-bar");
      if (pb) pb.style.display = "none";
      return;
    }

    // On mobile static pages (<=767px), .wh-fab-stack is hidden by CSS and progress bar is 0% until scrolled —
    // defer mounting until first scroll or desktop resize for ZERO initial body mutations (TBT = 0)!
    if (isStaticFastPage() && (window.innerWidth || 0) < 768 && (window.scrollY || 0) < 10) {
      if (!window.__WH_DEFER_FAB__) {
        window.__WH_DEFER_FAB__ = true;
        var wakeFab = function () {
          window.removeEventListener("scroll", wakeFab);
          window.removeEventListener("resize", wakeFab);
          mountFloatingBar();
          if ((window.innerWidth || 0) >= 768) mountNavbarTools();
        };
        window.addEventListener("scroll", wakeFab, { once: true, passive: true });
        window.addEventListener("resize", wakeFab, { once: true, passive: true });
      }
      return;
    }

    var bar = document.querySelector(".wh-progress-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "wh-progress-bar";
      bar.setAttribute("aria-hidden", "true");
      progressFill = document.createElement("div");
      progressFill.className = "wh-progress-fill";
      bar.appendChild(progressFill);
      document.body.appendChild(bar);
    } else {
      bar.style.display = "";
      progressFill = bar.querySelector(".wh-progress-fill");
    }

    if (!fabStack) {
      fabStack = document.createElement("div");
      fabStack.className = "wh-fab-stack";
      fabStack.setAttribute("data-wh-injected", "fab-stack");

      // Back to Top Button with circular progress ring
      topBtn = document.createElement("button");
      topBtn.type = "button";
      topBtn.className = "wh-fab-btn wh-fab-top";
      topBtn.setAttribute("aria-label", "Kembali ke atas");
      topBtn.setAttribute("title", "Kembali ke atas");
      topBtn.innerHTML =
        '<svg class="wh-ring" viewBox="0 0 48 48" aria-hidden="true">' +
          '<circle cx="24" cy="24" r="22" stroke-dasharray="' + ringCircumference + '" stroke-dashoffset="' + ringCircumference + '"></circle>' +
        '</svg>' + ICONS.arrowUp;
      ringCircle = topBtn.querySelector("circle");
      topBtn.addEventListener("click", function () {
        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      });

      // Modern Scroll-Aware WhatsApp Concierge Pill Wrapper (never doubles Hero WA!)
      var waWrap = document.createElement("div");
      waWrap.className = "wh-wa-wrap";
      waWrapEl = waWrap;

      var popover = document.createElement("div");
      popover.className = "wh-wa-popover";
      popover.setAttribute("role", "menu");
      popover.innerHTML =
        '<div class="wh-wa-pop-head">' +
          '<div>' +
            '<div class="wh-wa-pop-title">Konsultasi Cepat WhatsApp</div>' +
            '<div class="wh-wa-online-chip"><i></i><span>Online • Respon &lt; 15 menit</span></div>' +
            '<div class="wh-wa-pop-sub">' + WA_DISPLAY + '</div>' +
          '</div>' +
          '<button type="button" class="wh-close-btn" style="width:28px;height:28px" aria-label="Tutup menu">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="wh-wa-list">' +
          '<a class="wh-wa-item" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent("Halo WebHoster.co.id, saya ingin tanya detail paket website + domain & hosting.") + '"><span>Tanya Paket &amp; Harga</span>' + ICONS.chevronRight + '</a>' +
          '<a class="wh-wa-item" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent("Halo WebHoster.co.id, bisa bantu rekomendasikan desain website yang cocok untuk bisnis saya?") + '"><span>Rekomendasi Desain</span>' + ICONS.chevronRight + '</a>' +
          '<a class="wh-wa-item" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent("Halo WebHoster.co.id, saya ingin konsultasi pembuatan website custom sesuai kebutuhan bisnis.") + '"><span>Konsultasi Custom Web</span>' + ICONS.chevronRight + '</a>' +
          '<button type="button" class="wh-wa-item" data-wh-copy-wa="1"><span>Salin Nomor WhatsApp</span>' + ICONS.copy + '</button>' +
        '</div>';

      var waBtn = document.createElement("button");
      waBtn.type = "button";
      waBtn.className = "wh-fab-btn wh-fab-wa";
      waBtn.setAttribute("aria-label", "Buka menu konsultasi cepat WhatsApp");
      waBtn.setAttribute("aria-expanded", "false");
      waBtn.setAttribute("title", "Chat WhatsApp WebHoster");
      waBtn.innerHTML =
        '<span class="wh-wa-badge-ico">' + ICONS.wa + '<span class="wh-wa-live-dot" aria-hidden="true"></span></span>' +
        '<span class="wh-wa-pill-label"><span class="wh-wa-pill-main">Chat WhatsApp</span><span class="wh-wa-pill-sub">Respon cepat</span></span>';

      waBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var open = popover.classList.toggle("wh-open");
        waBtn.setAttribute("aria-expanded", String(open));
      });

      popover.querySelector(".wh-close-btn").addEventListener("click", function () {
        popover.classList.remove("wh-open");
        waBtn.setAttribute("aria-expanded", "false");
      });

      popover.querySelector("[data-wh-copy-wa]").addEventListener("click", function () {
        copyText(WA_DISPLAY, "Nomor WA disalin: " + WA_DISPLAY);
        popover.classList.remove("wh-open");
        waBtn.setAttribute("aria-expanded", "false");
      });

      document.addEventListener("click", function (ev) {
        if (!waWrap.contains(ev.target)) {
          popover.classList.remove("wh-open");
          waBtn.setAttribute("aria-expanded", "false");
        }
      });

      waWrap.appendChild(popover);
      waWrap.appendChild(waBtn);
      fabStack.appendChild(topBtn);
      fabStack.appendChild(waWrap);
      document.body.appendChild(fabStack);
    } else {
      fabStack.style.display = "flex";
    }

    // Native /harga/ jump pill is hidden cleanly so floating bar stays at standard bottom offset
    fabStack.classList.remove("wh-fab-offset");
    updateScrollProgress();
  }

  var scrollTicking = false;
  var headerScrolledState = false;
  function updateScrollProgress() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (progressFill) {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
      progressFill.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      if (ringCircle) {
        ringCircle.style.strokeDashoffset = String((ringCircumference * (1 - ratio)).toFixed(2));
      }
      if (topBtn) {
        topBtn.classList.toggle("wh-visible", y > 360);
      }
    }

    // Smart non-duplicate Floating WA visibility:
    // - On homepage (/): smoothly glides in ONLY after scrolling past Hero WA (y > 380)
    // - On /kontak/: hidden (the whole page is already a WA consultation form!)
    // - On other inner pages (/portofolio/, /tentang/, /templates/): visible after gentle scroll (y > 140)
    if (waWrapEl) {
      var showWa = !isKontakRoute() && (isHomeRoute() ? y > 380 : y > 140);
      if (waWrapEl.classList.contains("wh-wa-visible") !== showWa) {
        waWrapEl.classList.toggle("wh-wa-visible", showWa);
        if (!showWa) {
          var pop = waWrapEl.querySelector(".wh-wa-popover.wh-open");
          if (pop) pop.classList.remove("wh-open");
        }
      }
    }

    // Sticky header glass elevation state
    var hdr = document.querySelector("header.sticky");
    if (hdr) {
      var shouldScroll = y > 24;
      if (shouldScroll !== headerScrolledState || hdr.classList.contains("wh-scrolled") !== shouldScroll) {
        headerScrolledState = shouldScroll;
        hdr.classList.toggle("wh-scrolled", shouldScroll);
      }
    }

    // Subtle GPU-composited scroll parallax on desktop hero visual
    var heroBg = document.querySelector("section#beranda .hero-bg-responsive");
    if (heroBg) {
      if (!prefersReducedMotion() && window.innerWidth >= 1024 && y > 0 && y < 860) {
        var ty = (y * 0.12).toFixed(1);
        var sc = (1 + (y / 860) * 0.025).toFixed(4);
        heroBg.style.transform = "translate3d(0, " + ty + "px, 0) scale(" + sc + ")";
      } else if (heroBg.style.transform) {
        heroBg.style.transform = "";
      }
    }

    // Safety pass: ensure no scroll-reveal target stays hidden after fast scroll / anchor jump
    revealVisibleFallbacks();
  }

  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        updateScrollProgress();
        scrollTicking = false;
      });
    }
  }, { passive: true });

  // --------------------------------------------------------------------------
  // MOUNT 3: Harga Page — Duration Simulator (1-3 Years) & Compare Modal
  // --------------------------------------------------------------------------
  var currentYears = 1;

  function extractPackagesFromDom(section) {
    var grid = section.querySelector(".grid.grid-cols-1");
    if (!grid) return [];
    var cards = Array.prototype.slice.call(grid.children);
    return cards.map(function (card) {
      var h3 = card.querySelector("h3");
      var title = h3 ? h3.textContent.trim() : "";
      var allText = card.textContent || "";
      var priceSpans = card.querySelectorAll("span.font-mono");
      var yr1 = 0, renew = 0;
      for (var i = 0; i < priceSpans.length; i++) {
        var t = priceSpans[i].textContent.trim();
        if (!yr1 && /^Rp\s*[0-9.]+$/i.test(t)) yr1 = parseIDR(t);
        else if (!renew && /\/th/i.test(t)) renew = parseIDR(t);
      }
      if (!yr1) {
        var m1 = allText.match(/Rp\s*([0-9.]+)/);
        if (m1) yr1 = parseIDR(m1[0]);
      }
      if (!renew) {
        var m2 = allText.match(/Rp\s*([0-9.]+)\s*\/th/i);
        if (m2) renew = parseIDR(m2[0]);
      }
      if (!renew) renew = yr1;

      // Extract categories & bullet items (supports both div.space-y-2.5 and ul/li layouts)
      var categories = [];
      var groups = card.querySelectorAll("div.space-y-2\\.5");
      groups.forEach(function (grp) {
        var headerEl = grp.firstElementChild;
        var listEl = grp.children[1];
        if (!headerEl || !listEl) return;
        var catTitle = headerEl.textContent.trim().replace(/^[^A-Za-z0-9]+/, "");
        var items = [];
        Array.prototype.slice.call(listEl.children).forEach(function (row) {
          var txt = row.textContent.trim();
          if (txt) items.push(txt);
        });
        if (catTitle && items.length) categories.push({ title: catTitle, items: items });
      });
      if (!categories.length) {
        var lists = card.querySelectorAll("ul");
        lists.forEach(function (ul) {
          var catTitle = "FITUR";
          var prev = ul.previousElementSibling;
          if (prev && prev.textContent.trim()) catTitle = prev.textContent.trim().replace(/^[^A-Za-z0-9]+/, "");
          var items = [];
          ul.querySelectorAll("li").forEach(function (li) {
            var txt = li.textContent.trim();
            if (txt) items.push(txt);
          });
          if (items.length) categories.push({ title: catTitle, items: items });
        });
      }

      return { card: card, title: title, yr1: yr1, renew: renew, categories: categories };
    }).filter(function (p) { return p.title && p.yr1 > 0; });
  }

  function updateDurationSimulation(section, years) {
    currentYears = years;
    var segBtns = section.querySelectorAll(".wh-pricing-bar .wh-seg-btn");
    for (var i = 0; i < segBtns.length; i++) {
      var y = parseInt(segBtns[i].getAttribute("data-years"), 10);
      segBtns[i].setAttribute("aria-pressed", String(y === years));
    }

    var pkgs = extractPackagesFromDom(section);
    pkgs.forEach(function (pkg) {
      var box = pkg.card.querySelector(".wh-sim-box");
      if (!box) {
        box = document.createElement("div");
        box.className = "wh-sim-box";
        box.setAttribute("data-wh-injected", "sim-box");
        // Insert cleanly right after the renewal box (rounded-2xl) without touching any text
        var renewBox = pkg.card.querySelector("div.rounded-2xl");
        if (renewBox && renewBox.parentNode) {
          renewBox.parentNode.insertBefore(box, renewBox.nextSibling);
        } else {
          var firstPad = pkg.card.firstElementChild;
          if (firstPad) firstPad.appendChild(box);
        }
      }

      if (years <= 1) {
        if (box.classList.contains("wh-sim-active")) {
          box.classList.remove("wh-sim-active");
          box.setAttribute("data-sim-key", "");
        }
        return;
      }

      var simKey = years + ":" + pkg.yr1 + ":" + pkg.renew;
      if (box.getAttribute("data-sim-key") === simKey && box.classList.contains("wh-sim-active")) {
        return;
      }

      var total = pkg.yr1 + pkg.renew * (years - 1);
      var perMonth = Math.round(total / (years * 12));
      var savings = Math.max(0, pkg.yr1 * years - total);

      box.setAttribute("data-sim-key", simKey);
      box.innerHTML =
        '<div class="wh-sim-row">' +
          '<span class="wh-sim-label">Estimasi Total (' + years + ' Tahun)</span>' +
          '<span class="wh-sim-total">' + formatIDR(total) + '</span>' +
        '</div>' +
        '<div class="wh-sim-row">' +
          '<span class="wh-sim-label">Rata-rata ~' + formatIDR(perMonth) + '/bln</span>' +
          (savings > 0 ? '<span class="wh-sim-meta">Hemat ' + formatIDR(savings) + '</span>' : '') +
        '</div>';
      box.classList.add("wh-sim-active");
    });
  }

  function openCompareModal(section) {
    var pkgs = extractPackagesFromDom(section);
    if (!pkgs.length) return;

    if (!cmpModalOverlay) {
      cmpModalOverlay = document.createElement("div");
      cmpModalOverlay.className = "wh-overlay";
      cmpModalOverlay.setAttribute("role", "dialog");
      cmpModalOverlay.setAttribute("aria-modal", "true");
      cmpModalOverlay.setAttribute("aria-label", "Perbandingan Paket Website");

      var modal = document.createElement("div");
      modal.className = "wh-modal";
      modal.innerHTML =
        '<div class="wh-modal-head">' +
          '<div><h2 class="wh-modal-title">Perbandingan Lengkap Paket</h2><p class="wh-modal-sub">Bandingkan kapasitas, estimasi biaya 1–3 tahun, dan seluruh fasilitas</p></div>' +
          '<button type="button" class="wh-close-btn" aria-label="Tutup">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="wh-modal-body" id="wh-cmp-body"></div>';

      cmpModalOverlay.appendChild(modal);
      cmpModalOverlay.addEventListener("click", function (ev) {
        if (ev.target === cmpModalOverlay) closeAllOverlays();
      });
      modal.querySelector(".wh-close-btn").addEventListener("click", closeAllOverlays);
      document.body.appendChild(cmpModalOverlay);
    }

    // Build unified category & feature matrix
    var catOrder = [];
    var catMap = {};
    pkgs.forEach(function (pkg) {
      pkg.categories.forEach(function (cat) {
        if (!catMap[cat.title]) {
          catMap[cat.title] = [];
          catOrder.push(cat.title);
        }
        cat.items.forEach(function (feat) {
          // Group Web Space rows cleanly under one row
          var key = /\d+\s*GB\s*Web Space/i.test(feat) ? "Kapasitas Web Space SSD" : feat;
          if (catMap[cat.title].indexOf(key) === -1) catMap[cat.title].push(key);
        });
      });
    });

    var body = document.getElementById("wh-cmp-body");
    body.innerHTML = "";

    var wrap = document.createElement("div");
    wrap.className = "wh-table-wrap";
    var table = document.createElement("table");
    table.className = "wh-cmp-table";

    var thead = document.createElement("thead");
    var hr = document.createElement("tr");
    var th0 = document.createElement("th");
    th0.textContent = "Spesifikasi & Biaya";
    hr.appendChild(th0);

    pkgs.forEach(function (pkg) {
      var th = document.createElement("th");
      th.className = "wh-col-center";
      var nameSpan = document.createElement("span");
      nameSpan.textContent = pkg.title;
      var priceSpan = document.createElement("span");
      priceSpan.className = "wh-cmp-price";
      priceSpan.textContent = formatIDR(pkg.yr1);
      var subSpan = document.createElement("span");
      subSpan.className = "wh-cmp-sub";
      subSpan.textContent = "Perpanjangan " + formatIDR(pkg.renew) + "/th";
      th.appendChild(nameSpan);
      th.appendChild(priceSpan);
      th.appendChild(subSpan);
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);

    var tbody = document.createElement("tbody");

    // Multi-year summary rows
    [
      { label: "Total Estimasi 2 Tahun", calc: function (p) { return formatIDR(p.yr1 + p.renew); } },
      { label: "Total Estimasi 3 Tahun", calc: function (p) { return formatIDR(p.yr1 + p.renew * 2); } }
    ].forEach(function (rowDef) {
      var tr = document.createElement("tr");
      var td0 = document.createElement("td");
      td0.textContent = rowDef.label;
      tr.appendChild(td0);
      pkgs.forEach(function (p) {
        var td = document.createElement("td");
        td.className = "wh-col-center";
        td.style.fontWeight = "700";
        td.textContent = rowDef.calc(p);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });

    // Feature categories
    catOrder.forEach(function (catTitle) {
      var catTr = document.createElement("tr");
      catTr.className = "wh-cat-row";
      var catTd = document.createElement("td");
      catTd.colSpan = pkgs.length + 1;
      catTd.textContent = catTitle;
      catTr.appendChild(catTd);
      tbody.appendChild(catTr);

      catMap[catTitle].forEach(function (featKey) {
        var tr = document.createElement("tr");
        var td0 = document.createElement("td");
        td0.textContent = featKey;
        tr.appendChild(td0);

        pkgs.forEach(function (p) {
          var td = document.createElement("td");
          td.className = "wh-col-center";
          var allItems = [];
          p.categories.forEach(function (c) { allItems = allItems.concat(c.items); });

          if (featKey === "Kapasitas Web Space SSD") {
            var found = allItems.find(function (x) { return /\d+\s*GB\s*Web Space/i.test(x); });
            td.style.fontWeight = "700";
            td.style.color = "var(--wh-ink)";
            td.textContent = found ? found.replace(/\s*Web Space/i, "") : "—";
          } else {
            var has = allItems.indexOf(featKey) !== -1;
            var span = document.createElement("span");
            span.className = has ? "wh-check-yes" : "wh-check-no";
            span.textContent = has ? "Termasuk" : "—";
            td.appendChild(span);
          }
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
    });

    table.appendChild(tbody);
    wrap.appendChild(table);
    body.appendChild(wrap);

    cmpModalOverlay.classList.add("wh-open");
    document.body.style.overflow = "hidden";
  }

  function mountPricingTools() {
    if (!isHargaRoute()) return;
    var section = document.getElementById("paket-harga");
    if (!section) return;
    var grid = section.querySelector(".grid.grid-cols-1");
    if (!grid) return;

    if (!section.querySelector('[data-wh-injected="pricing-bar"]')) {
      var bar = document.createElement("div");
      bar.className = "wh-pricing-bar";
      bar.setAttribute("data-wh-injected", "pricing-bar");

      var seg = document.createElement("div");
      seg.className = "wh-seg-group";
      seg.setAttribute("role", "group");
      seg.setAttribute("aria-label", "Simulasi Durasi Berlangganan");

      [
        { years: 1, label: "1 Tahun", pill: "" },
        { years: 2, label: "2 Tahun", pill: "Hemat" },
        { years: 3, label: "3 Tahun", pill: "Paling Hemat" }
      ].forEach(function (opt) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wh-seg-btn";
        btn.setAttribute("data-years", String(opt.years));
        btn.setAttribute("aria-pressed", String(opt.years === currentYears));
        btn.textContent = opt.label;
        if (opt.pill) {
          var pill = document.createElement("span");
          pill.className = "wh-seg-pill";
          pill.textContent = opt.pill;
          btn.appendChild(pill);
        }
        btn.addEventListener("click", function () {
          updateDurationSimulation(section, opt.years);
        });
        seg.appendChild(btn);
      });

      var actionsWrap = document.createElement("div");
      actionsWrap.className = "wh-pricing-actions";

      var wizTrigger = document.createElement("button");
      wizTrigger.type = "button";
      wizTrigger.className = "wh-compare-trigger wh-compare-accent";
      wizTrigger.innerHTML = ICONS.sparkles + "<span>Bantu Pilih</span>";
      wizTrigger.addEventListener("click", openWizardModal);

      var galleryLink = document.createElement("a");
      galleryLink.href = "/portofolio/";
      galleryLink.className = "wh-compare-trigger";
      galleryLink.innerHTML = ICONS.layers + "<span>Galeri Desain</span>";

      var cmpBtn = document.createElement("button");
      cmpBtn.type = "button";
      cmpBtn.className = "wh-compare-trigger";
      cmpBtn.innerHTML = ICONS.compare + "<span>Bandingkan</span>";
      cmpBtn.addEventListener("click", function () {
        openCompareModal(section);
      });

      var quoteBtn = document.createElement("button");
      quoteBtn.type = "button";
      quoteBtn.className = "wh-compare-trigger";
      quoteBtn.innerHTML = ICONS.copy + "<span>Salin Penawaran</span>";
      quoteBtn.addEventListener("click", function () {
        copyPricingQuoteSummary(section);
      });

      actionsWrap.appendChild(wizTrigger);
      actionsWrap.appendChild(galleryLink);
      actionsWrap.appendChild(cmpBtn);
      actionsWrap.appendChild(quoteBtn);
      bar.appendChild(seg);
      bar.appendChild(actionsWrap);
      grid.parentNode.insertBefore(bar, grid);
    }

    mountDomainChecker(section, grid);
    updateDurationSimulation(section, currentYears);
  }

  function copyPricingQuoteSummary(section) {
    var pkgs = extractPackagesFromDom(section);
    var params = new URLSearchParams(window.location.search);
    var chosenTpl = params.get("template") || "";
    var yrs = currentYears || 1;
    var lines = [
      "Ringkasan Penawaran Website — WebHoster.co.id",
      "Durasi Simulasi: " + yrs + " Tahun"
    ];
    if (chosenTpl) lines.push("Desain Pilihan: " + chosenTpl);
    lines.push("");
    pkgs.forEach(function (p) {
      var total = p.yr1 + p.renew * (yrs - 1);
      var perMo = Math.round(total / (yrs * 12));
      lines.push("• Paket " + p.title + ": " + formatIDR(total) + " (~" + formatIDR(perMo) + "/bln | Perpanjangan " + formatIDR(p.renew) + "/th)");
    });
    lines.push("");
    lines.push("Sudah termasuk Gratis Domain (.com / .my.id) + Hosting SSD + SSL.");
    lines.push("Konsultasi WA: https://wa.me/" + WA_PHONE);
    copyText(lines.join("\n"), "Ringkasan penawaran disalin — siap tempel ke WA!");
  }

  // --------------------------------------------------------------------------
  // FEATURE A: Cek Cepat & Simulasi Nama Domain (.com / .my.id / .id / .co.id)
  // --------------------------------------------------------------------------
  function sanitizeDomainLabel(raw) {
    return String(raw || "")
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .replace(/\.(com|my\.id|co\.id|id|net|org|biz\.id)$/i, "")
      .replace(/[^a-z0-9-]+/g, "")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48);
  }

  function mountDomainChecker(section, grid) {
    if (!section || !grid || section.querySelector('[data-wh-injected="domain-checker"]')) return;
    var box = document.createElement("div");
    box.className = "wh-domain-box";
    box.setAttribute("data-wh-injected", "domain-checker");

    box.innerHTML =
      '<div class="wh-domain-head">' +
        '<div class="wh-domain-title-wrap">' +
          '<span class="wh-domain-ico">' + ICONS.globe + '</span>' +
          '<div>' +
            '<div class="wh-domain-title">Cek Ide Nama Domain Bisnis Anda</div>' +
            '<div class="wh-domain-sub">Gratis domain .com / .my.id / .id termasuk dalam semua paket website</div>' +
          '</div>' +
        '</div>' +
        '<form class="wh-domain-form" novalidate>' +
          '<div class="wh-domain-input-wrap">' +
            '<span class="wh-domain-prefix">www.</span>' +
            '<input type="text" class="wh-domain-input" placeholder="contoh: majujaya" aria-label="Masukkan nama bisnis untuk cek domain" autocomplete="off" />' +
          '</div>' +
          '<button type="submit" class="wh-domain-submit">Cek Domain</button>' +
        '</form>' +
      '</div>' +
      '<div class="wh-domain-results" aria-live="polite"></div>';

    var form = box.querySelector(".wh-domain-form");
    var input = box.querySelector(".wh-domain-input");
    var resultsEl = box.querySelector(".wh-domain-results");

    var EXTS = [
      { tld: ".com", note: "Gratis di Paket", rdap: "https://rdap.verisign.com/com/v1/domain/" },
      { tld: ".my.id", note: "Gratis di Paket", rdap: "" },
      { tld: ".id", note: "Gratis di Paket", rdap: "" },
      { tld: ".co.id", note: "Khusus PT / CV", rdap: "" }
    ];

    function checkComRdap(domain, badgeEl) {
      if (typeof fetch !== "function") return;
      var ctrl = typeof AbortController === "function" ? new AbortController() : null;
      var tId = ctrl ? setTimeout(function () { ctrl.abort(); }, 3500) : null;
      fetch("https://rdap.verisign.com/com/v1/domain/" + encodeURIComponent(domain), ctrl ? { signal: ctrl.signal } : {})
        .then(function (res) {
          if (tId) clearTimeout(tId);
          if (res.status === 404) {
            badgeEl.textContent = "Tersedia";
            badgeEl.className = "wh-dom-status wh-dom-avail";
          } else if (res.ok) {
            badgeEl.textContent = "Sudah Dipakai";
            badgeEl.className = "wh-dom-status wh-dom-taken";
          } else {
            badgeEl.textContent = "Siap Dicek CS";
            badgeEl.className = "wh-dom-status";
          }
        })
        .catch(function () {
          if (tId) clearTimeout(tId);
          badgeEl.textContent = "Siap Dicek CS";
          badgeEl.className = "wh-dom-status";
        });
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var slug = sanitizeDomainLabel(input.value);
      resultsEl.innerHTML = "";
      if (slug.length < 3) {
        resultsEl.classList.add("wh-open");
        var err = document.createElement("div");
        err.className = "wh-domain-err";
        err.textContent = "Masukkan minimal 3 huruf/angka untuk mengecek nama domain.";
        resultsEl.appendChild(err);
        input.focus();
        return;
      }
      input.value = slug;
      resultsEl.classList.add("wh-open");

      var cardsWrap = document.createElement("div");
      cardsWrap.className = "wh-domain-grid";
      var chosenTpl = new URLSearchParams(window.location.search).get("template") || "";

      EXTS.forEach(function (ext) {
        var fullDomain = slug + ext.tld;
        var card = document.createElement("div");
        card.className = "wh-dom-card";

        var top = document.createElement("div");
        top.className = "wh-dom-top";
        var nameEl = document.createElement("div");
        nameEl.className = "wh-dom-name";
        nameEl.textContent = fullDomain;
        var statusEl = document.createElement("span");
        statusEl.className = "wh-dom-status";
        statusEl.textContent = ext.rdap ? "Mengecek..." : "Siap Dicek CS";
        top.appendChild(nameEl);
        top.appendChild(statusEl);

        var noteEl = document.createElement("div");
        noteEl.className = "wh-dom-note";
        noteEl.textContent = ext.note;

        var acts = document.createElement("div");
        acts.className = "wh-dom-acts";

        var waMsg = "Halo WebHoster.co.id, tolong bantu cek & amankan domain " + fullDomain +
          (chosenTpl ? " untuk desain " + chosenTpl : "") + ".";
        var aWa = document.createElement("a");
        aWa.href = "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(waMsg);
        aWa.target = "_blank";
        aWa.rel = "noopener noreferrer";
        aWa.className = "wh-dom-btn-primary";
        aWa.textContent = "Kunci via WA";

        var btnCopy = document.createElement("button");
        btnCopy.type = "button";
        btnCopy.className = "wh-dom-btn-sec";
        btnCopy.setAttribute("aria-label", "Salin " + fullDomain);
        btnCopy.innerHTML = ICONS.copy;
        btnCopy.addEventListener("click", function () {
          copyText(fullDomain, "Domain disalin: " + fullDomain);
        });

        acts.appendChild(aWa);
        acts.appendChild(btnCopy);
        card.appendChild(top);
        card.appendChild(noteEl);
        card.appendChild(acts);
        cardsWrap.appendChild(card);

        if (ext.rdap) checkComRdap(fullDomain, statusEl);
      });

      resultsEl.appendChild(cardsWrap);
    });

    box.id = "wh-domain-box";
    grid.parentNode.insertBefore(box, grid.nextSibling);

    // Auto-check domain if arrived from Homepage Hero Domain Bar (?domain=...)
    var qDomain = new URLSearchParams(window.location.search).get("domain");
    if (qDomain && qDomain.trim().length >= 3) {
      input.value = sanitizeDomainLabel(qDomain);
      setTimeout(function () {
        form.dispatchEvent(new Event("submit", { cancelable: true }));
        if (window.location.hash === "#wh-domain-box") {
          box.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
        }
      }, 220);
    }
  }

  // --------------------------------------------------------------------------
  // FEATURE B: Smart Wizard "Bantu Pilih" (3 Steps -> Package + Designs)
  // --------------------------------------------------------------------------
  var wizState = { step: 1, category: "Company Profile", scale: "pro", years: 2 };

  function openWizardModal() {
    closeAllOverlays();
    wizState.step = 1;

    if (!wizModalOverlay) {
      wizModalOverlay = document.createElement("div");
      wizModalOverlay.className = "wh-overlay";
      wizModalOverlay.setAttribute("role", "dialog");
      wizModalOverlay.setAttribute("aria-modal", "true");
      wizModalOverlay.setAttribute("aria-label", "Bantu Pilih Paket dan Desain Website");

      var modal = document.createElement("div");
      modal.className = "wh-modal wh-wiz-dialog";
      modal.innerHTML =
        '<div class="wh-modal-head">' +
          '<div><h2 class="wh-modal-title">Bantu Pilih Paket &amp; Desain</h2><p class="wh-modal-sub">3 langkah singkat untuk rekomendasi paling pas bagi bisnis Anda</p></div>' +
          '<button type="button" class="wh-close-btn" aria-label="Tutup">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="wh-modal-body" id="wh-wiz-body"></div>';

      wizModalOverlay.appendChild(modal);
      wizModalOverlay.addEventListener("click", function (ev) {
        if (ev.target === wizModalOverlay) closeAllOverlays();
      });
      modal.querySelector(".wh-close-btn").addEventListener("click", closeAllOverlays);
      document.body.appendChild(wizModalOverlay);
    }

    renderWizardStep();
    wizModalOverlay.classList.add("wh-open");
    document.body.style.overflow = "hidden";
  }

  function renderWizardStep() {
    var body = document.getElementById("wh-wiz-body");
    if (!body) return;
    body.innerHTML = "";

    // Progress indicator (3 steps)
    var prog = document.createElement("div");
    prog.className = "wh-wiz-steps";
    ["1. Bidang Usaha", "2. Kebutuhan", "3. Hasil"].forEach(function (lbl, idx) {
      var s = document.createElement("span");
      var n = idx + 1;
      s.className = "wh-wiz-step" + (wizState.step === n ? " wh-active" : (wizState.step > n ? " wh-done" : ""));
      s.textContent = lbl;
      prog.appendChild(s);
    });
    body.appendChild(prog);

    if (wizState.step === 1) {
      var q1 = document.createElement("h3");
      q1.className = "wh-wiz-q";
      q1.textContent = "Apa bidang usaha atau jenis website yang ingin Anda buat?";
      body.appendChild(q1);

      var cats = [
        { key: "Otomotif", desc: "Dealer mobil/motor, showroom, sales otomotif", icon: "car" },
        { key: "Company Profile", desc: "PT, CV, kontraktor, konsultan, jasa profesional", icon: "building" },
        { key: "Toko Online", desc: "Katalog produk & order cepat via WhatsApp", icon: "bag" },
        { key: "F&B / Resto", desc: "Kafe, restoran, katering, menu digital QR", icon: "utensils" },
        { key: "Kesehatan", desc: "Klinik, praktik dokter, layanan kesehatan", icon: "heartPulse" },
        { key: "Travel & Tour", desc: "Paket wisata, rental mobil, biro perjalanan", icon: "compass" }
      ];
      var g1 = document.createElement("div");
      g1.className = "wh-wiz-grid";
      cats.forEach(function (c) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wh-wiz-opt" + (wizState.category === c.key ? " wh-selected" : "");
        btn.innerHTML =
          '<span class="wh-wiz-opt-ico">' + (ICONS[c.icon] || ICONS.layers) + '</span>' +
          '<span class="wh-wiz-opt-body"><strong>' + c.key + '</strong><small>' + c.desc + '</small></span>';
        btn.addEventListener("click", function () {
          wizState.category = c.key;
          wizState.step = 2;
          renderWizardStep();
        });
        g1.appendChild(btn);
      });
      body.appendChild(g1);
      return;
    }

    if (wizState.step === 2) {
      var q2 = document.createElement("h3");
      q2.className = "wh-wiz-q";
      q2.textContent = "Pilih skala kebutuhan & rencana durasi website Anda:";
      body.appendChild(q2);

      var scales = [
        { key: "basic", title: "Baru Mulai / Profil Ringkas", sub: "2GB SSD • Cocok untuk profil usaha, landing page & brosur online", tag: "Paket Basic" },
        { key: "pro", title: "Bisnis Berkembang + SEO & Katalog", sub: "10GB SSD • Paling diminati, ruang lega untuk foto produk & artikel", tag: "Paket Pro (Populer)" },
        { key: "premium", title: "Skala Besar / Katalog & Trafik Tinggi", sub: "20GB SSD • Performa maksimal untuk katalog besar & iklan aktif", tag: "Paket Premium" }
      ];
      var g2 = document.createElement("div");
      g2.className = "wh-wiz-list";
      scales.forEach(function (sc) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wh-wiz-opt wh-wiz-opt-row" + (wizState.scale === sc.key ? " wh-selected" : "");
        btn.innerHTML =
          '<span class="wh-wiz-opt-body"><strong>' + sc.title + '</strong><small>' + sc.sub + '</small></span>' +
          '<span class="wh-wiz-pill">' + sc.tag + '</span>';
        btn.addEventListener("click", function () {
          wizState.scale = sc.key;
          renderWizardStep();
        });
        g2.appendChild(btn);
      });
      body.appendChild(g2);

      var durWrap = document.createElement("div");
      durWrap.className = "wh-wiz-dur";
      var durLbl = document.createElement("div");
      durLbl.className = "wh-wiz-dur-lbl";
      durLbl.textContent = "Rencana durasi berlangganan:";
      durWrap.appendChild(durLbl);

      var seg = document.createElement("div");
      seg.className = "wh-seg-group";
      [
        { y: 1, l: "1 Tahun", p: "" },
        { y: 2, l: "2 Tahun", p: "Hemat" },
        { y: 3, l: "3 Tahun", p: "Paling Hemat" }
      ].forEach(function (d) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "wh-seg-btn";
        b.setAttribute("aria-pressed", String(wizState.years === d.y));
        b.textContent = d.l;
        if (d.p) {
          var sp = document.createElement("span");
          sp.className = "wh-seg-pill";
          sp.textContent = d.p;
          b.appendChild(sp);
        }
        b.addEventListener("click", function () {
          wizState.years = d.y;
          renderWizardStep();
        });
        seg.appendChild(b);
      });
      durWrap.appendChild(seg);
      body.appendChild(durWrap);

      var nav = document.createElement("div");
      nav.className = "wh-wiz-nav";
      var backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "wh-port-btn-sec";
      backBtn.textContent = "← Kembali";
      backBtn.addEventListener("click", function () { wizState.step = 1; renderWizardStep(); });

      var nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "wh-port-btn-cta";
      nextBtn.style.width = "auto";
      nextBtn.style.padding = "0 22px";
      nextBtn.innerHTML = "<span>Lihat Rekomendasi</span>" + ICONS.arrowRight;
      nextBtn.addEventListener("click", function () { wizState.step = 3; renderWizardStep(); });

      nav.appendChild(backBtn);
      nav.appendChild(nextBtn);
      body.appendChild(nav);
      return;
    }

    // Step 3: Result recommendation + matching designs (auto-synced with site-config.json)
    var PKGS = {
      basic: { name: "Basic", yr1: 900000, renew: 700000, space: "2GB SSD + Gratis Domain" },
      pro: { name: "Pro", yr1: 1300000, renew: 900000, space: "10GB SSD + Gratis Domain" },
      premium: { name: "Premium", yr1: 1700000, renew: 1100000, space: "20GB SSD + Gratis Domain" }
    };
    if (Array.isArray(SITE_CONFIG.pricing)) {
      SITE_CONFIG.pricing.forEach(function (cp) {
        var k = String(cp.id || cp.name || "").toLowerCase();
        if (PKGS[k]) {
          if (cp.name) PKGS[k].name = String(cp.name);
          if (Number(cp.year1) > 0) PKGS[k].yr1 = Number(cp.year1);
          if (Number(cp.renew) > 0) PKGS[k].renew = Number(cp.renew);
        }
      });
    }
    var pkg = PKGS[wizState.scale] || PKGS.pro;
    var total = pkg.yr1 + pkg.renew * (wizState.years - 1);
    var perMo = Math.round(total / (wizState.years * 12));
    var save = Math.max(0, pkg.yr1 * wizState.years - total);

    var resCard = document.createElement("div");
    resCard.className = "wh-wiz-result";
    resCard.innerHTML =
      '<div class="wh-wiz-res-top">' +
        '<div>' +
          '<span class="wh-wiz-pill">Rekomendasi Terbaik • ' + wizState.category + '</span>' +
          '<h3 class="wh-wiz-res-title">Paket ' + pkg.name + ' (' + wizState.years + ' Tahun)</h3>' +
          '<p class="wh-wiz-res-sub">' + pkg.space + ' • Perpanjangan ' + formatIDR(pkg.renew) + '/th</p>' +
        '</div>' +
        '<div class="wh-wiz-res-price">' +
          '<strong>' + formatIDR(total) + '</strong>' +
          '<span>~' + formatIDR(perMo) + '/bln' + (save > 0 ? ' • Hemat ' + formatIDR(save) : '') + '</span>' +
        '</div>' +
      '</div>';
    body.appendChild(resCard);

    // Pick 3 matching designs from live catalog
    var catalog = readLocalCatalogItems();
    var matched = catalog.filter(function (it) { return it.category === wizState.category; });
    if (matched.length < 2) {
      matched = matched.concat(catalog.filter(function (it) { return it.category !== wizState.category; }));
    }
    matched = matched.slice(0, 3);

    var dTitle = document.createElement("div");
    dTitle.className = "wh-wiz-dur-lbl";
    dTitle.style.marginTop = "16px";
    dTitle.textContent = "Desain pilihan yang cocok untuk " + wizState.category + ":";
    body.appendChild(dTitle);

    var dGrid = document.createElement("div");
    dGrid.className = "wh-wiz-designs";
    matched.forEach(function (it) {
      var dc = document.createElement("div");
      dc.className = "wh-wiz-design-card";
      dc.innerHTML =
        '<div class="wh-wiz-d-name">' + it.name + '</div>' +
        '<div class="wh-wiz-d-cat">' + it.category + ' • ' + it.cms + '</div>';
      var acts = document.createElement("div");
      acts.className = "wh-wiz-d-acts";
      var aChoose = document.createElement("a");
      aChoose.href = "/harga/?template=" + encodeURIComponent(it.name) + "#paket-harga";
      aChoose.className = "wh-dom-btn-primary";
      aChoose.textContent = "Pilih Desain";
      aChoose.addEventListener("click", closeAllOverlays);

      var aDetail = document.createElement("a");
      aDetail.href = "/portofolio/?item=" + encodeURIComponent(it.name);
      aDetail.className = "wh-dom-btn-sec";
      aDetail.textContent = "Detail";
      aDetail.addEventListener("click", closeAllOverlays);

      acts.appendChild(aChoose);
      acts.appendChild(aDetail);
      dc.appendChild(acts);
      dGrid.appendChild(dc);
    });
    body.appendChild(dGrid);

    var firstDesignName = matched[0] ? matched[0].name : "";
    var waText = "Halo WebHoster.co.id, dari hasil Bantu Pilih saya tertarik dengan:\n" +
      "• Bidang Usaha: " + wizState.category + "\n" +
      "• Rekomendasi Paket: " + pkg.name + " (" + wizState.years + " Tahun — " + formatIDR(total) + ")\n" +
      (firstDesignName ? "• Referensi Desain: " + firstDesignName + "\n" : "") +
      "Mohon info lanjut untuk pemesanan.";

    var footNav = document.createElement("div");
    footNav.className = "wh-wiz-nav";
    var resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "wh-port-btn-sec";
    resetBtn.textContent = "Ulangi Pilihan";
    resetBtn.addEventListener("click", function () { wizState.step = 1; renderWizardStep(); });

    var waCta = document.createElement("a");
    waCta.href = "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(waText);
    waCta.target = "_blank";
    waCta.rel = "noopener noreferrer";
    waCta.className = "wh-port-btn-cta";
    waCta.style.width = "auto";
    waCta.style.padding = "0 20px";
    waCta.innerHTML = ICONS.wa + "<span>Konsultasi Hasil via WA</span>";

    footNav.appendChild(resetBtn);
    footNav.appendChild(waCta);
    body.appendChild(footNav);
  }

  // --------------------------------------------------------------------------
  // FEATURE C: Global Quick Search Command Palette (Ctrl + K / Navbar Icon)
  // --------------------------------------------------------------------------
  function openQuickSearchModal() {
    closeAllOverlays();
    if (!cmdModalOverlay) {
      cmdModalOverlay = document.createElement("div");
      cmdModalOverlay.className = "wh-overlay";
      cmdModalOverlay.setAttribute("role", "dialog");
      cmdModalOverlay.setAttribute("aria-modal", "true");
      cmdModalOverlay.setAttribute("aria-label", "Pencarian Cepat WebHoster");

      var dialog = document.createElement("div");
      dialog.className = "wh-modal wh-cmd-dialog";
      dialog.innerHTML =
        '<div class="wh-cmd-head">' +
          ICONS.search +
          '<input type="search" id="wh-cmd-input" class="wh-cmd-input" placeholder="Cari desain, paket (Basic/Pro/Premium), atau halaman..." autocomplete="off" />' +
          '<kbd class="wh-cmd-kbd">ESC</kbd>' +
          '<button type="button" class="wh-close-btn" style="width:32px;height:32px" aria-label="Tutup">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="wh-cmd-list" id="wh-cmd-list" role="listbox"></div>' +
        '<div class="wh-cmd-foot"><span>Gunakan ↑ ↓ lalu Enter untuk membuka</span><span>Ctrl + K</span></div>';

      cmdModalOverlay.appendChild(dialog);
      cmdModalOverlay.addEventListener("click", function (ev) {
        if (ev.target === cmdModalOverlay) closeAllOverlays();
      });
      dialog.querySelector(".wh-close-btn").addEventListener("click", closeAllOverlays);

      var inp = dialog.querySelector("#wh-cmd-input");
      inp.addEventListener("input", function () { renderQuickSearchList(inp.value); });
      inp.addEventListener("keydown", function (ev) {
        var list = document.getElementById("wh-cmd-list");
        if (!list) return;
        var items = Array.prototype.slice.call(list.querySelectorAll(".wh-cmd-item"));
        if (!items.length) return;
        var cur = items.findIndex(function (el) { return el.classList.contains("wh-active"); });
        if (ev.key === "ArrowDown") {
          ev.preventDefault();
          var next = (cur + 1) % items.length;
          items.forEach(function (el, i) { el.classList.toggle("wh-active", i === next); });
          items[next].scrollIntoView({ block: "nearest" });
        } else if (ev.key === "ArrowUp") {
          ev.preventDefault();
          var prev = (cur - 1 + items.length) % items.length;
          items.forEach(function (el, i) { el.classList.toggle("wh-active", i === prev); });
          items[prev].scrollIntoView({ block: "nearest" });
        } else if (ev.key === "Enter") {
          ev.preventDefault();
          var pick = items[cur >= 0 ? cur : 0];
          if (pick) pick.click();
        }
      });

      document.body.appendChild(cmdModalOverlay);
    }

    var searchEl = document.getElementById("wh-cmd-input");
    if (searchEl) searchEl.value = "";
    renderQuickSearchList("");
    cmdModalOverlay.classList.add("wh-open");
    document.body.style.overflow = "hidden";
    setTimeout(function () { if (searchEl) searchEl.focus(); }, 40);
  }

  function renderQuickSearchList(query) {
    var listEl = document.getElementById("wh-cmd-list");
    if (!listEl) return;
    listEl.innerHTML = "";
    var q = String(query || "").trim().toLowerCase();

    var entries = [
      { group: "Aksi Cepat", title: "Bantu Pilih Paket & Desain (Quiz 15 Detik)", sub: "Rekomendasi otomatis sesuai jenis usaha & budget", icon: "sparkles", action: function () { openWizardModal(); } },
      { group: "Aksi Cepat", title: "Cek Ide Nama Domain (.com / .my.id)", sub: "Cek ketersediaan & kunci nama domain di halaman Paket Harga", icon: "globe", href: "/harga/#paket-harga" },
      { group: "Aksi Cepat", title: "Konsultasi Langsung via WhatsApp", sub: "Respon cepat tim WebHoster (" + WA_DISPLAY + ")", icon: "wa", href: "https://wa.me/" + WA_PHONE, ext: true },
      { group: "Paket Harga", title: "Paket Basic — Rp 900.000/th", sub: "2GB Web Space SSD + Gratis Domain + Perpanjangan Rp 700rb/th", icon: "compare", href: "/harga/#paket-harga" },
      { group: "Paket Harga", title: "Paket Pro — Rp 1.300.000/th (Populer)", sub: "10GB Web Space SSD + Gratis Domain + Perpanjangan Rp 900rb/th", icon: "compare", href: "/harga/#paket-harga" },
      { group: "Paket Harga", title: "Paket Premium — Rp 1.700.000/th", sub: "20GB Web Space SSD + Gratis Domain + Perpanjangan Rp 1,1jt/th", icon: "compare", href: "/harga/#paket-harga" },
      { group: "Halaman", title: "Beranda WebHoster", sub: "Ringkasan layanan & desain pilihan", icon: "layers", href: "/" },
      { group: "Halaman", title: "Galeri Portofolio per Kategori", sub: "Jelajahi seluruh desain berdasarkan bidang usaha", icon: "grid", href: "/portofolio/" },
      { group: "Halaman", title: "Tentang WebHoster & Kontak", sub: "Profil perusahaan & formulir konsultasi proyek", icon: "building", href: "/kontak/" }
    ];

    var catalog = readLocalCatalogItems();
    catalog.forEach(function (item) {
      entries.push({
        group: "Desain Website",
        title: item.name,
        sub: item.category + " • " + item.cms,
        icon: (CATEGORY_META[item.category] && CATEGORY_META[item.category].icon) || "layers",
        href: "/portofolio/?item=" + encodeURIComponent(item.name)
      });
    });

    var filtered = entries.filter(function (e) {
      if (!q) return true;
      return (e.title + " " + e.sub + " " + e.group).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 14);

    if (!filtered.length) {
      var emp = document.createElement("div");
      emp.className = "wh-cmd-empty";
      emp.textContent = 'Tidak ditemukan hasil untuk "' + query + '". Coba kata kunci "Pro", "Otomotif", atau "Domain".';
      listEl.appendChild(emp);
      return;
    }

    var lastGroup = "";
    filtered.forEach(function (e, idx) {
      if (e.group !== lastGroup) {
        lastGroup = e.group;
        var g = document.createElement("div");
        g.className = "wh-cmd-group";
        g.textContent = e.group;
        listEl.appendChild(g);
      }
      var el = document.createElement(e.href ? "a" : "button");
      if (e.href) {
        el.href = e.href;
        if (e.ext) { el.target = "_blank"; el.rel = "noopener noreferrer"; }
      } else {
        el.type = "button";
      }
      el.className = "wh-cmd-item" + (idx === 0 ? " wh-active" : "");
      el.setAttribute("role", "option");
      el.innerHTML =
        '<span class="wh-cmd-ico">' + (ICONS[e.icon] || ICONS.layers) + '</span>' +
        '<span class="wh-cmd-text"><strong>' + e.title + '</strong><small>' + e.sub + '</small></span>' +
        '<span class="wh-cmd-arrow">' + ICONS.arrowRight + '</span>';
      el.addEventListener("click", function (ev) {
        if (e.action) {
          ev.preventDefault();
          e.action();
        } else {
          closeAllOverlays();
        }
      });
      listEl.appendChild(el);
    });
  }

  // --------------------------------------------------------------------------
  // MOUNT 4: Template Card Wishlist Heart Buttons (/, /harga/, /templates/)
  // --------------------------------------------------------------------------
  function mountTemplateHearts() {
    if (isAdminRoute() || isPreviewRoute()) return;
    if (window.location.pathname.indexOf("/portofolio") === 0) return;

    var grids = document.querySelectorAll("main .grid");
    grids.forEach(function (grid) {
      if (grid.closest("#paket-harga")) return;

      Array.prototype.slice.call(grid.children).forEach(function (card) {
        if (card.querySelector('[data-wh-injected="fav-btn"]')) return;

        var actionTexts = Array.prototype.slice.call(card.querySelectorAll("a, button")).map(function (el) {
          return (el.textContent || "").trim();
        }).join(" | ");
        var isTemplateCard =
          actionTexts.indexOf("Live Demo") !== -1 ||
          actionTexts.indexOf("Buka Live Demo") !== -1 ||
          actionTexts.indexOf("Lihat Detail Template") !== -1 ||
          actionTexts.indexOf("Pilih Template") !== -1 ||
          actionTexts.indexOf("Gunakan Template") !== -1 ||
          actionTexts.indexOf("Pilih Desain & Paket") !== -1;

        if (!isTemplateCard) return;

        var txt = card.textContent || "";
        var titleEl = card.querySelector("h3, h4");
        var name = titleEl ? titleEl.textContent.trim() : "";
        if (!name || name.length < 3) return;

        // Lookup exact category & demoUrl from catalog storage if available
        var catalogHit = null;
        try {
          var catRaw = localStorage.getItem("wh_templates_catalog");
          if (catRaw) {
            var catArr = JSON.parse(catRaw);
            if (Array.isArray(catArr)) {
              catalogHit = catArr.find(function (x) {
                return x && x.name && x.name.toLowerCase().trim() === name.toLowerCase();
              });
            }
          }
        } catch (e) {}

        var demoMatch = txt.match(/demo\.jasapembuatanwebsitesalesmobil\.co\.id\/[A-Za-z0-9_-]+/i);
        var demoUrl = (catalogHit && catalogHit.demoUrl)
          ? catalogHit.demoUrl
          : (demoMatch ? "https://" + demoMatch[0] : "");

        var category = (catalogHit && catalogHit.category) ? catalogHit.category : "Desain Website";
        if (category === "Desain Website") {
          var badges = card.querySelectorAll("span");
          for (var i = 0; i < badges.length; i++) {
            var bt = badges[i].textContent.trim();
            if (/^(Company Profile|Otomotif|Toko Online|F&B \/ Resto|Kesehatan|Travel & Tour)$/i.test(bt)) {
              category = bt;
              break;
            }
          }
        }

        var key = name.toLowerCase();
        var btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("data-wh-injected", "fav-btn");
        btn.setAttribute("data-fav-key", key);

        btn.addEventListener("click", function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          toggleFavorite({ key: key, name: name, category: category, demoUrl: demoUrl });
        });

        // Cards with a preview image get a floating heart at bottom-right of image;
        // Text-only cards (e.g. homepage "Pilihan Desain Siap Pakai") get a clean inline
        // footer button so it NEVER overlaps "Visual Builder" at top-right!
        var imgHost = card.querySelector("img") ? card.querySelector("img").parentElement : null;
        if (imgHost && getComputedStyle(imgHost).position !== "static") {
          btn.className = "wh-fav-btn wh-fav-bottom";
          btn.innerHTML = ICONS.heart;
          imgHost.appendChild(btn);
        } else {
          btn.className = "wh-fav-inline";
          btn.innerHTML = ICONS.heart + '<span class="wh-fav-inline-txt">Simpan ke Favorit</span>';
          var ctaStack = card.querySelector("div.mt-auto");
          if (ctaStack) {
            ctaStack.appendChild(btn);
          } else {
            card.appendChild(btn);
          }
        }
      });
    });

    syncFavoriteUI();
  }

  // --------------------------------------------------------------------------
  // MOUNT 5: Eye-Catching Motion Choreography (Spotlight + Scroll Reveals + Hero)
  // --------------------------------------------------------------------------
  var revealObserver = null;
  var spotlightBound = false;
  var lastPathname = window.location.pathname;

  function finishReveal(el) {
    if (!el || el.getAttribute("data-wh-revealed") === "1") return;
    el.setAttribute("data-wh-revealed", "1");
    el.classList.add("wh-in");
    if (revealObserver) revealObserver.unobserve(el);
    var delayMs = parseInt(el.style.getPropertyValue("--wh-delay"), 10) || 0;
    setTimeout(function () {
      el.classList.remove("wh-reveal", "wh-in");
      el.style.removeProperty("--wh-delay");
    }, 680 + delayMs);
  }

  function revealVisibleFallbacks() {
    var pending = document.querySelectorAll(".wh-reveal:not(.wh-in)");
    if (!pending.length) return;
    var vh = window.innerHeight || 800;
    // Pass 1: Read geometry only (zero layout thrashing)
    var toShow = [];
    for (var i = 0; i < pending.length; i++) {
      var rect = pending[i].getBoundingClientRect();
      if (rect.top < vh * 0.96 && rect.bottom > -40) toShow.push(pending[i]);
    }
    // Pass 2: Write classes only
    for (var j = 0; j < toShow.length; j++) finishReveal(toShow[j]);
  }

  function ensureRevealObserver() {
    if (revealObserver || typeof IntersectionObserver === "undefined") return;
    revealObserver = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          finishReveal(entries[i].target);
        }
      }
    }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
  }

  function bindGlobalSpotlight() {
    if (spotlightBound) return;
    spotlightBound = true;
    var ptrTicking = false;
    var lastX = 0, lastY = 0, lastTarget = null;

    document.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch" || prefersReducedMotion()) return;
      lastX = e.clientX;
      lastY = e.clientY;
      lastTarget = e.target;
      if (!ptrTicking) {
        ptrTicking = true;
        window.requestAnimationFrame(function () {
          ptrTicking = false;
          var card = lastTarget && lastTarget.closest ? lastTarget.closest(".wh-spot-card") : null;
          if (!card) return;
          var rect = card.getBoundingClientRect();
          card.style.setProperty("--wh-mx", (lastX - rect.left).toFixed(1) + "px");
          card.style.setProperty("--wh-my", (lastY - rect.top).toFixed(1) + "px");
        });
      }
    }, { passive: true });
  }

  function mountMotionChoreography() {
    if (isAdminRoute() || isPreviewRoute()) return;
    if (isStaticFastPage() && (window.innerWidth || 0) < 768) return;

    // 1. Cursor-tracking spotlight on direct grid cards & primary CTA banners
    var spotTargets = document.querySelectorAll(
      'main section:not(#beranda) .grid > div, ' +
      'main section:not(#beranda) div[class*="bg-gradient-to-r"][class*="rounded-3xl"], ' +
      'main section:not(#beranda) div[class*="bg-gradient-to-r"][class*="rounded-2xl"]'
    );
    for (var s = 0; s < spotTargets.length; s++) {
      var st = spotTargets[s];
      if (!st.classList.contains("wh-spot-card") && !st.closest(".wh-overlay")) {
        st.classList.add("wh-spot-card");
      }
    }

    if (prefersReducedMotion()) return;

    // 2. Smooth SPA route enter animation when pathname changes
    var curPath = window.location.pathname;
    if (curPath !== lastPathname) {
      lastPathname = curPath;
      var mainEl = document.querySelector("main");
      if (mainEl) {
        mainEl.classList.remove("wh-page-enter");
        void mainEl.offsetWidth;
        mainEl.classList.add("wh-page-enter");
      }
    }

    // 3. Above-the-fold Hero staggered entrance (runs once per homepage mount)
    var hero = document.querySelector("section#beranda");
    if (hero && !hero.getAttribute("data-wh-hero-done")) {
      hero.setAttribute("data-wh-hero-done", "1");
      if ((window.scrollY || 0) < 120) {
        var heroCol = hero.querySelector("h1") ? hero.querySelector("h1").parentElement : null;
        if (heroCol) {
          var heroKids = Array.prototype.slice.call(heroCol.children);
          for (var h = 0; h < heroKids.length; h++) {
            heroKids[h].style.setProperty("--wh-hero-delay", Math.min(h * 75, 300) + "ms");
            heroKids[h].classList.add("wh-hero-anim");
          }
        }
      }
    }

    // 4. Below-the-fold Scroll-Triggered Stagger Reveals (Desktop/non-static — strictly 2-pass zero layout thrashing!)
    if (isStaticFastPage() && (window.innerWidth || 0) < 768) return;
    ensureRevealObserver();
    if (!revealObserver) return;

    var vh = window.innerHeight || 800;
    var revealEls = document.querySelectorAll(
      'main section:not(#beranda) > div > div.text-center, ' +
      'main section:not(#beranda) .grid > div, ' +
      'main section:not(#beranda) div[class*="bg-gradient-to-r"][class*="rounded-3xl"]'
    );

    // Pass 1: READ all bounding rects before ANY DOM write (prevents N synchronous reflows!)
    var aboveFold = [];
    var belowFold = [];
    for (var r = 0; r < revealEls.length; r++) {
      var el = revealEls[r];
      if (el.getAttribute("data-wh-revealed") === "1" || el.classList.contains("wh-reveal")) continue;
      if (el.closest(".wh-overlay")) continue;
      var rect = el.getBoundingClientRect();
      if (rect.top <= vh * 0.92) {
        aboveFold.push(el);
      } else {
        var delay = 0;
        if (el.parentElement && el.parentElement.classList.contains("grid")) {
          var siblings = Array.prototype.slice.call(el.parentElement.children);
          var idx = siblings.indexOf(el);
          var cols = el.parentElement.className.indexOf("lg:grid-cols-4") !== -1 ? 4 : 3;
          delay = (idx % cols) * 80;
        }
        belowFold.push({ el: el, delay: Math.min(delay, 240) });
      }
    }

    // Pass 2: WRITE attributes & classes after all reads finish
    for (var a = 0; a < aboveFold.length; a++) {
      aboveFold[a].setAttribute("data-wh-revealed", "1");
    }
    for (var b = 0; b < belowFold.length; b++) {
      belowFold[b].el.style.setProperty("--wh-delay", belowFold[b].delay + "ms");
      belowFold[b].el.classList.add("wh-reveal");
      revealObserver.observe(belowFold[b].el);
    }
  }

  // --------------------------------------------------------------------------
  // MOUNT 6: Paket Harga External Redirect & Landing -> /portofolio/ Routing
  // --------------------------------------------------------------------------
  var routingBound = false;

  function safeHttpUrl(url) {
    if (!url) return "";
    var trimmed = String(url).trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(trimmed)) return "https://" + trimmed;
    return "";
  }

  function safeImageUrl(url) {
    if (!url) return "";
    var trimmed = String(url).trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^\/(?!\/)/.test(trimmed)) return trimmed;
    if (/^data:image\/(png|jpe?g|webp|gif|avif);base64,/i.test(trimmed)) return trimmed;
    return "";
  }

  function isPortfolioRoute() {
    return window.location.pathname.indexOf("/portofolio") === 0;
  }

  function syncPricingAndPortfolioLinks() {
    if (isAdminRoute()) return;

    // 1. Landing Page #portofolio showcase cards -> direct into /portofolio/?item=<name>
    var lpCards = document.querySelectorAll("section#portofolio .grid a");
    for (var i = 0; i < lpCards.length; i++) {
      var ca = lpCards[i];
      var hEl = ca.querySelector("h3, h4");
      var nm = hEl ? hEl.textContent.trim() : "";
      var dest = nm ? "/portofolio/?item=" + encodeURIComponent(nm) : "/portofolio/";
      if (ca.getAttribute("href") !== dest) ca.setAttribute("href", dest);
      if (ca.getAttribute("data-wh-route") !== "portfolio-item") ca.setAttribute("data-wh-route", "portfolio-item");
    }

    // 2. Route catalog-browse CTAs ("Pilih Katalog Template") to /portofolio/ while keeping all Paket Harga links on /harga/
    var anchors = document.querySelectorAll('a[href*="/harga"]');
    for (var j = 0; j < anchors.length; j++) {
      var a = anchors[j];
      if (a.closest("#portofolio .grid") || a.getAttribute("data-wh-route") === "portfolio-item") continue;
      var txt = (a.textContent || "").trim();
      var lower = txt.toLowerCase();
      var isCatalogBrowse =
        (lower.indexOf("katalog") !== -1 || lower.indexOf("desain website siap pakai") !== -1) &&
        lower.indexOf("paket") === -1 &&
        lower.indexOf("harga") === -1 &&
        lower.indexOf("order") === -1;

      if (isCatalogBrowse) {
        if (a.getAttribute("href") !== "/portofolio/") a.setAttribute("href", "/portofolio/");
        if (a.getAttribute("data-wh-route") !== "portfolio-browse") a.setAttribute("data-wh-route", "portfolio-browse");
      }
    }
  }

  function bindGlobalRoutingInterceptor() {
    if (routingBound) return;
    routingBound = true;

    document.addEventListener("click", function (ev) {
      if (isAdminRoute()) return;
      var target = ev.target && ev.target.closest ? ev.target.closest("a, button") : null;
      if (!target) return;

      // On /harga/, "(Ganti Template ↑)" originally scrolled to hidden #katalog-template -> open /portofolio/ instead
      if (isHargaRoute() && target.tagName === "BUTTON" && target.closest("#paket-harga")) {
        var btxt = (target.textContent || "").toLowerCase();
        if (btxt.indexOf("ganti template") !== -1) {
          ev.preventDefault();
          ev.stopPropagation();
          window.location.href = "/portofolio/";
          return;
        }
      }

      if (target.tagName !== "A") return;
      var routeTag = target.getAttribute("data-wh-route");
      var href = target.getAttribute("href") || "";

      if (routeTag === "portfolio-item" || routeTag === "portfolio-browse") {
        ev.preventDefault();
        ev.stopPropagation();
        window.location.href = href || "/portofolio/";
        return;
      }

      // Guard dynamic React cards inside Landing Page #portofolio if clicked before link sync
      if (target.closest("section#portofolio .grid") && /^\/harga(\/|\?|#|$)/.test(href)) {
        ev.preventDefault();
        ev.stopPropagation();
        var h = target.querySelector("h3, h4");
        window.location.href = h ? "/portofolio/?item=" + encodeURIComponent(h.textContent.trim()) : "/portofolio/";
      }
    }, true);
  }

  // --------------------------------------------------------------------------
  // MOUNT 7: Grouped Detailed /portofolio/ Directory (Synced with Landing Page)
  // --------------------------------------------------------------------------
  var DEFAULT_PORTFOLIO_ITEMS = [
    {
      id: "001-luxury-auto",
      name: "001 - Luxury Auto",
      category: "Otomotif",
      badge: "Best Seller",
      description: "Desain eksklusif bernuansa showroom mewah untuk sales mobil premium, lengkap dengan katalog unit HD, profil konsultan, dan CTA WhatsApp instan.",
      features: ["Katalog Unit Luxury & Galeri HD", "Profil Sales & Testimoni Pembeli", "Tombol Simulasi Kredit & Test Drive WA", "100% Mobile Friendly & SEO Ready"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/luxury",
      imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "002-velocity-motors",
      name: "002 - Velocity Motors",
      category: "Otomotif",
      badge: "Populer",
      description: "Tampilan sporty dan dinamis untuk dealer mobil modern & performa tinggi dengan highlight promo bulanan serta formulir booking test drive cepat.",
      features: ["Tampilan Sporty & Dinamis Modern", "Highlight Promo DP Ringan & Cashback", "Formulir Booking Test Drive Instan", "Optimasi Kecepatan Muat PageSpeed 95+"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/velocity",
      imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "003-premium-auto",
      name: "003 - Premium Auto",
      category: "Otomotif",
      badge: "Populer",
      description: "Layout korporat dealer resmi kelas atas yang menonjolkan kepercayaan merek, daftar harga OTR transparan, dan konsultasi kredit langsung via WA.",
      features: ["Daftar Harga OTR & Varian Tipe Jelas", "Desain Dealer Resmi Profesional", "Integrasi WhatsApp CS & Telepon 1 Klik", "100% Responsif di Smartphone & PC"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/premiumauto",
      imageUrl: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "004-auto-luxe",
      name: "004 - Auto Luxe",
      category: "Otomotif",
      badge: "Siap Pakai",
      description: "Desain minimalis elegan dengan fokus visual kendaraan yang tajam, galeri serah terima unit konsumen, dan struktur konversi tinggi untuk iklan Ads.",
      features: ["Visual Showcase Mobil Tajam & Bersih", "Galeri Serah Terima Unit Konsumen", "Struktur Siap Iklan Google & Meta Ads", "Integrasi WhatsApp & Lokasi Dealer"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/autoluxe",
      imageUrl: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "005-nusantara-auto",
      name: "005 - Nusantara Auto",
      category: "Otomotif",
      badge: "Siap Pakai",
      description: "Dirancang untuk dealer dan sales mobil resmi seluruh Indonesia dengan katalog multi-tipe, rincian cicilan bulanan, dan profil sales terpercaya.",
      features: ["Katalog Multi-Tipe & Filter Kategori", "Rincian Simulasi DP & Angsuran", "Kartu Profil Sales Resmi & Area Layanan", "Optimasi SEO Lokal Kota & Dealer"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/nusantaraauto",
      imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "006-auto-elite",
      name: "006 - Auto Elite",
      category: "Otomotif",
      badge: "Populer",
      description: "Gaya modern eksekutif untuk showroom mobil baru maupun mobil bekas berkualitas dengan badge inspeksi unit dan tombol konsultasi cepat.",
      features: ["Gaya Eksekutif Showroom Modern", "Highlight Keunggulan & Garansi Unit", "Tombol Hitung Kredit Cepat via WA", "Navigasi Ringan & Mobile First"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/autoelite",
      imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "007-retro-mobil",
      name: "007 - Retro Mobil",
      category: "Otomotif",
      badge: "Siap Pakai",
      description: "Desain berkarakter unik dengan sentuhan klasik-modern untuk showroom mobil hobi, koleksi spesial, hingga dealer mobil pilihan yang ingin tampil beda.",
      features: ["Karakter Visual Unik & Mudah Diingat", "Etalase Spesifikasi Unit Lengkap", "Galeri Foto Detail Eksterior & Interior", "Terhubung Langsung ke WhatsApp Sales"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/retromobil",
      imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "008-family-auto",
      name: "008 - Family Auto",
      category: "Otomotif",
      badge: "Populer",
      description: "Ramah dan informatif untuk penjualan mobil keluarga MPV & SUV, menyoroti kenyamanan kabin, promo paket kredit ringan, dan testimoni keluarga.",
      features: ["Fokus Katalog MPV & SUV Keluarga", "Info Promo Cicilan & Bonus Aksesoris", "Section Testimoni Pembeli Terverifikasi", "Tampilan Nyaman Dibaca di Layar HP"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/familyauto",
      imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "009-auto-showroom",
      name: "009 - Auto Showroom",
      category: "Otomotif",
      badge: "Best Seller",
      description: "Layout showroom digital lengkap dengan etalase stok mobil siap kirim, filter harga & transmisi, serta tombol tanya stok langsung ke WhatsApp.",
      features: ["Etalase Stok Unit Siap Kirim", "Spesifikasi Ringkas Transmisi & Mesin", "Tombol Cek Stok & Harga OTR via WA", "Optimasi SEO & Google Maps Dealer"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/autoshowroom",
      imageUrl: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "010-auto-prime",
      name: "010 - Auto Prime",
      category: "Otomotif",
      badge: "Siap Pakai",
      description: "Desain profesional serba guna untuk sales executive ATPM dengan fokus kecepatan loading, tabel harga OTR rapi, dan CTA WhatsApp yang jelas.",
      features: ["Tabel Harga OTR Rapi & Mudah Update", "Loading Super Cepat di Jaringan 4G", "Formulir Minta Brosur & Pricelist", "100% Mobile Friendly & Responsif"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/autoprime",
      imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "011-oto-room",
      name: "011 - Oto Room",
      category: "Otomotif",
      badge: "Siap Pakai",
      description: "Tampilan ruang pamer virtual yang bersih dan rapi, memudahkan calon pembeli membandingkan tipe mobil serta menghubungi sales dalam satu klik.",
      features: ["Ruang Pamer Virtual Bersih & Teratur", "Kartu Perbandingan Varian Tipe Mobil", "Galeri Delivery & Testimoni Klien", "Integrasi WhatsApp CS Otomatis"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/otoroom",
      imageUrl: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "012-dealer-premium",
      name: "012 - Dealer Premium",
      category: "Otomotif",
      badge: "Populer",
      description: "Konsep website dealer resmi premium dengan banner promo besar, katalog lini produk unggulan, layanan tukar tambah, dan jadwal test drive.",
      features: ["Banner Promo Utama Berkonversi Tinggi", "Layanan Trade-In & Tukar Tambah Mobil", "Katalog Produk Unggulan & Brosur PDF", "Keamanan SSL & Optimasi SEO Google"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/dealerpremium",
      imageUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "013-maxy-garage",
      name: "013 - Maxy Garage",
      category: "Otomotif",
      badge: "Siap Pakai",
      description: "Cocok untuk showroom mobil bekas berkualitas, garasi otomotif, maupun sales multi-brand dengan grid foto kendaraan yang menonjol.",
      features: ["Grid Katalog Multi-Brand & Mobil Bekas", "Highlight Kondisi & Riwayat Unit", "Filter Cepat Kategori Kendaraan", "Tombol Nego & Jadwal Cek Unit via WA"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/maxygarage",
      imageUrl: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "014-garasi-kita",
      name: "014 - Garasi Kita",
      category: "Otomotif",
      badge: "Siap Pakai",
      description: "Nuansa hangat dan bersahabat untuk showroom lokal serta jual beli mobil terpercaya, dilengkapi katalog stok update dan peta lokasi showroom.",
      features: ["Desain Hangat & Terpercaya untuk Pembeli", "Katalog Stok Mobil Mudah Dikelola", "Integrasi Google Maps Lokasi Garasi", "100% Responsif di Smartphone & Tablet"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/garasikita",
      imageUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "015-ruang-mobil",
      name: "015 - Ruang Mobil",
      category: "Otomotif",
      badge: "Siap Pakai",
      description: "Struktur katalog modern dengan kartu spesifikasi jelas, tab kategori SUV/MPV/Sedan, dan tombol konsultasi pembiayaan syariah maupun konvensional.",
      features: ["Kartu Spesifikasi Ringkas & Informatif", "Pengelompokan Tipe SUV, MPV & City Car", "CTA Simulasi Kredit & Promo Bulan Ini", "Ringan & Optimal untuk Google PageSpeed"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/ruangmobil",
      imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "016-room-cars",
      name: "016 - Room Cars",
      category: "Otomotif",
      badge: "Siap Pakai",
      description: "Etalase digital kontemporer untuk sales mobil dan showroom modern dengan visual besar, highlight cicilan mulai ringan, dan kontak cepat.",
      features: ["Visual Header Modern & Eye-Catching", "Highlight Cicilan Ringan & Promo DP", "Galeri Foto Konsumen & Review Bintang 5", "Integrasi WhatsApp Floating Instan"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/roomcars",
      imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "017-macfy",
      name: "017 - Macfy",
      category: "Otomotif",
      badge: "Baru",
      description: "Desain modern minimalis bergaya startup otomotif yang bersih, tipografi tegas, dan fokus pada pengalaman browsing katalog mobil di perangkat HP.",
      features: ["Tipografi Tegas & Layout Minimalis", "Pengalaman Browsing Mobile Super Halus", "Katalog Unit Cepat dengan CTA Jelas", "Siap Integrasi Meta Pixel & Google Ads"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/macfy",
      imageUrl: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "018-sentra-mobil",
      name: "018 - SENTRA MOBIL",
      category: "Otomotif",
      badge: "Populer",
      description: "Website pusat penjualan mobil terlengkap untuk dealer skala besar maupun bursa mobil dengan banyak kategori, promo musiman, dan tim sales.",
      features: ["Struktur Pusat Penjualan & Bursa Mobil", "Katalog Banyak Unit Tetap Ringan", "Section Promo Bulanan & Paket Kredit", "Formulir Konsultasi Cepat ke WhatsApp"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/sentramobil",
      imageUrl: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "019-mobil-murah",
      name: "019 - Mobil Murah",
      category: "Otomotif",
      badge: "Populer",
      description: "Didesain khusus untuk promosi mobil LCGC, promo DP minim, dan penawaran harga terbaik dengan badge diskon mencolok yang mendorong chat WA.",
      features: ["Fokus Promo DP Minim & Harga Terbaik", "Badge Diskon & Penawaran Spesial Jelas", "Tombol Minta Hitungan Kredit 1 Klik", "Optimasi Konversi Iklan Media Sosial"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/mobilmurah",
      imageUrl: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "020-ecomotion",
      name: "020 - EcoMotion",
      category: "Otomotif",
      badge: "Baru",
      description: "Didesain khusus untuk dealer kendaraan listrik (EV) dan hybrid dengan visual terang modern, badge spesifikasi Fast Charging, dan booking test drive.",
      features: ["Showcase Mobil Listrik & Hybrid Modern", "Kartu Spesifikasi Jarak Tempuh & Baterai", "Formulir Booking Test Drive Instan", "Optimasi SEO & Mobile First"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/ecomotion",
      imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "021-luxe-drive",
      name: "021 - Luxe Drive",
      category: "Otomotif",
      badge: "Best Seller",
      description: "Memadukan tampilan elegan dealer resmi ATPM dengan 3 kartu aksi instan (Promo Bulan Ini, Simulasi Kredit Mandiri, dan Uji Coba Test Drive VIP).",
      features: ["Tampilan Showroom Premium Dark & Clean", "3 Kartu Aksi Cepat Sales Otomotif", "100% Responsif di Smartphone & PC", "Integrasi WhatsApp CS Otomatis"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/021-luxedrive",
      imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "022-autodrive",
      name: "022 - AutoDrive",
      category: "Otomotif",
      badge: "Baru",
      description: "Desain generasi terbaru untuk sales mobil profesional dengan tata letak modern, etalase unit terlaris, rincian promo OTR, dan CTA WA cepat.",
      features: ["Tata Letak Generasi Baru Super Rapi", "Etalase Unit Terlaris & Harga OTR", "Section Testimoni & Serah Terima Mobil", "Loading Ringan & SEO Friendly"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/022-autodrive",
      imageUrl: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "023-famora-drive",
      name: "023 - Famora Drive",
      category: "Otomotif",
      badge: "Best Seller",
      description: "Solusi terbaik untuk showroom & dealer mobil modern. Dilengkapi katalog unit lengkap, tombol simulasi kredit, profil konsultan, dan integrasi WA.",
      features: ["Katalog Unit Mobil HD & Filter Kategori", "100% Mobile Friendly & Responsif", "Tombol Simulasi Kredit & Test Drive WA", "Optimasi SEO Google PageSpeed 95+"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/023-famoradrive",
      imageUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "024-shevara-auto",
      name: "024 - Shevara Auto",
      category: "Otomotif",
      badge: "Baru",
      description: "Desain showroom elegan kontemporer dengan komposisi kartu kendaraan presisi, sorotan promo kredit bunga ringan, dan tombol konsultasi langsung.",
      features: ["Komposisi Kartu Kendaraan Presisi", "Sorotan Promo Kredit & Bonus Pembelian", "Profil Sales Konsultan Profesional", "100% Mobile Friendly & Cepat Dibuka"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/024-shevaraauto",
      imageUrl: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "025-velora-drive",
      name: "025 - Velora Drive",
      category: "Otomotif",
      badge: "Baru",
      description: "Tampilan futuristik dan bersih untuk dealer mobil terbaru, menghadirkan showcase unit interaktif, detail fitur unggulan, dan booking test drive WA.",
      features: ["Tampilan Futuristik & Modern Bersih", "Showcase Detail Fitur & Varian Mobil", "Booking Test Drive & Pricelist via WA", "Optimasi SEO Google & Meta Ads"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/025-veloradrive",
      imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    },
    {
      id: "026-autoviaroom",
      name: "026 - AutoviaRoom",
      category: "Otomotif",
      badge: "Baru",
      description: "Showroom otomotif digital terbaru dengan navigasi intuitif, daftar unit lengkap beserta estimasi angsuran, dan pengalaman mobile sekelas aplikasi.",
      features: ["Showroom Digital Generasi Terbaru", "Daftar Unit & Estimasi Angsuran Jelas", "Pengalaman Mobile Rapi Sekelas Aplikasi", "Integrasi WhatsApp & Lokasi Showroom"],
      demoUrl: "https://demo.jasapembuatanwebsitesalesmobil.co.id/026-autoviaroom",
      imageUrl: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=560&auto=format&fit=crop&q=72&fm=webp",
      cms: "Visual Builder"
    }
  ];

  var CATEGORY_META = {
    "Otomotif": { icon: "car", sub: "Website dealer mobil, showroom, sales otomotif, dan kendaraan listrik siap pakai." },
    "Company Profile": { icon: "building", sub: "Website korporat profesional untuk PT, CV, kontraktor, dan jasa konsultan." },
    "Toko Online": { icon: "bag", sub: "Katalog produk e-commerce modern dengan sistem checkout cepat via WhatsApp." },
    "Travel & Tour": { icon: "compass", sub: "Paket wisata, rental kendaraan, dan booking perjalanan instan." },
    "F&B / Resto": { icon: "utensils", sub: "Menu digital QR, profil kafe, roastery, dan reservasi restoran modern." },
    "Kesehatan": { icon: "heartPulse", sub: "Website klinik, rumah sakit, jadwal dokter, dan layanan kesehatan keluarga." },
    "Landing Page": { icon: "layers", sub: "Halaman penawaran berkonversi tinggi siap pakai untuk iklan Google & Meta Ads." }
  };

  var UPCOMING_CATEGORIES = [
    { name: "Company Profile", icon: "building", status: "On Progress", description: "Desain website korporat profesional untuk PT, CV, kontraktor, dan jasa konsultan." },
    { name: "Toko Online", icon: "bag", status: "On Progress", description: "Katalog produk e-commerce modern dengan sistem checkout cepat via WhatsApp." },
    { name: "F&B / Resto", icon: "utensils", status: "On Progress", description: "Menu digital QR, profil kafe, roastery, dan reservasi restoran modern." },
    { name: "Kesehatan", icon: "heartPulse", status: "On Progress", description: "Website klinik, rumah sakit, jadwal dokter, dan layanan kesehatan keluarga." },
    { name: "Travel & Tour", icon: "compass", status: "On Progress", description: "Paket wisata, open trip, rental kendaraan, dan booking perjalanan instan." },
    { name: "Landing Page", icon: "layers", status: "On Progress", description: "Halaman penawaran berkonversi tinggi siap pakai untuk iklan Google & Meta Ads." }
  ];

  function getPendingUpcomingCategories(liveCounts) {
    return UPCOMING_CATEGORIES.filter(function (u) {
      return u && u.name && !(liveCounts && liveCounts[u.name]);
    });
  }

  function buildUpcomingWaUrl(catName) {
    return "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(
      "Halo WebHoster.co.id, saya tertarik dengan pembuatan website kategori " + catName + " (yang sedang On Progress). Mohon informasi pembuatan custom atau jadwal rilis desainnya."
    );
  }

  function buildUpcomingGroupEl(list) {
    var grp = document.createElement("div");
    grp.className = "wh-port-group wh-upcoming-group";
    grp.setAttribute("data-port-group", "upcoming-on-progress");

    var head = document.createElement("div");
    head.className = "wh-port-group-head";
    head.innerHTML =
      '<div class="wh-port-group-left">' +
        '<div class="wh-port-group-ico">' + ICONS.layers + '</div>' +
        '<div><h2 class="wh-port-group-title">Kategori Lainnya</h2>' +
        '<p class="wh-port-group-sub">Katalog desain siap pakai untuk bidang usaha berikut sedang dalam tahap pengembangan. Tetap melayani pembuatan custom sesuai kebutuhan Anda.</p></div>' +
      '</div>' +
      '<div class="wh-port-group-right">' +
        '<span class="wh-upcoming-pill-head"><i class="wh-upcoming-dot" aria-hidden="true"></i>' + list.length + ' Kategori On Progress</span>' +
      '</div>';
    grp.appendChild(head);

    var grid = document.createElement("div");
    grid.className = "wh-upcoming-grid";
    list.forEach(function (u) {
      var card = document.createElement("article");
      card.className = "wh-upcoming-card";
      card.setAttribute("data-upcoming-cat", u.name);

      var top = document.createElement("div");
      top.className = "wh-upcoming-top";
      var ico = document.createElement("div");
      ico.className = "wh-upcoming-ico";
      ico.innerHTML = ICONS[u.icon] || ICONS.layers;
      var badge = document.createElement("span");
      badge.className = "wh-upcoming-badge";
      badge.innerHTML = '<i class="wh-upcoming-dot" aria-hidden="true"></i><span>' + (u.status || "On Progress") + '</span>';
      top.appendChild(ico);
      top.appendChild(badge);

      var body = document.createElement("div");
      var h3 = document.createElement("h3");
      h3.className = "wh-upcoming-title";
      h3.textContent = u.name;
      var desc = document.createElement("p");
      desc.className = "wh-upcoming-desc";
      desc.textContent = u.description || "";
      body.appendChild(h3);
      body.appendChild(desc);

      var foot = document.createElement("div");
      foot.className = "wh-upcoming-foot";
      var note = document.createElement("span");
      note.className = "wh-upcoming-note";
      note.textContent = "Dalam pengembangan";
      var cta = document.createElement("a");
      cta.href = buildUpcomingWaUrl(u.name);
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
      cta.className = "wh-upcoming-cta";
      cta.innerHTML = "<span>Konsultasi Custom</span>" + ICONS.arrowRight;
      foot.appendChild(note);
      foot.appendChild(cta);

      card.appendChild(top);
      card.appendChild(body);
      card.appendChild(foot);
      grid.appendChild(card);
    });
    grp.appendChild(grid);
    return grp;
  }

  function buildUpcomingSpotlightEl(catObj, totalLive) {
    var box = document.createElement("div");
    box.className = "wh-upcoming-spotlight";
    box.setAttribute("data-upcoming-spotlight", catObj.name);

    var ico = document.createElement("div");
    ico.className = "wh-upcoming-spot-ico";
    ico.innerHTML = ICONS[catObj.icon] || ICONS.layers;

    var badge = document.createElement("span");
    badge.className = "wh-upcoming-badge";
    badge.innerHTML = '<i class="wh-upcoming-dot" aria-hidden="true"></i><span>' + (catObj.status || "On Progress") + '</span>';

    var h2 = document.createElement("h2");
    h2.textContent = "Kategori " + catObj.name + " Sedang On Progress";

    var p = document.createElement("p");
    p.textContent = (catObj.description ? catObj.description + " " : "") +
      "Saat ini katalog desain siap pakai untuk kategori ini sedang kami siapkan. Anda tetap bisa konsultasi pembuatan website custom sesuai kebutuhan bisnis sekarang juga.";

    var acts = document.createElement("div");
    acts.className = "wh-upcoming-spot-actions";

    var wa = document.createElement("a");
    wa.href = buildUpcomingWaUrl(catObj.name);
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    wa.className = "wh-port-btn-cta";
    wa.innerHTML = ICONS.wa + "<span>Konsultasi &amp; Request via WA</span>";

    var back = document.createElement("button");
    back.type = "button";
    back.className = "wh-port-btn-sec";
    back.innerHTML = ICONS.layers + "<span>Lihat " + totalLive + " Desain Siap Pakai</span>";
    back.addEventListener("click", function () {
      portState.activeCat = "all";
      portState.search = "";
      var inp = document.getElementById("wh-port-search");
      if (inp) inp.value = "";
      renderPortfolioHubContent();
    });

    acts.appendChild(wa);
    acts.appendChild(back);

    box.appendChild(ico);
    box.appendChild(document.createElement("br"));
    box.appendChild(badge);
    box.appendChild(h2);
    box.appendChild(p);
    box.appendChild(acts);
    return box;
  }

  function normalizeCategoryName(raw) {
    var s = String(raw || "").trim();
    var l = s.toLowerCase();
    if (!s) return "Company Profile";
    if (l.indexOf("otomotif") !== -1 || l.indexOf("auto") !== -1 || l.indexOf("mobil") !== -1 || l.indexOf("motor") !== -1 || l.indexOf("dealer") !== -1 || l.indexOf("showroom") !== -1) return "Otomotif";
    if (l.indexOf("toko") !== -1 || l.indexOf("shop") !== -1 || l.indexOf("commerce") !== -1 || l.indexOf("store") !== -1) return "Toko Online";
    if (l.indexOf("travel") !== -1 || l.indexOf("tour") !== -1 || l.indexOf("wisata") !== -1 || l.indexOf("rental") !== -1) return "Travel & Tour";
    if (l.indexOf("f&b") !== -1 || l.indexOf("resto") !== -1 || l.indexOf("cafe") !== -1 || l.indexOf("kafe") !== -1 || l.indexOf("kuliner") !== -1 || l.indexOf("kopi") !== -1) return "F&B / Resto";
    if (l.indexOf("kesehatan") !== -1 || l.indexOf("klinik") !== -1 || l.indexOf("clinic") !== -1 || l.indexOf("medis") !== -1) return "Kesehatan";
    if (l.indexOf("landing") !== -1) return "Landing Page";
    if (l.indexOf("company") !== -1 || l.indexOf("korporat") !== -1 || l.indexOf("perusahaan") !== -1) return "Company Profile";
    return s;
  }

  function cleanCopyNoWp(str) {
    if (!str) return "";
    return String(str)
      .replace(/WordPress\s*\+\s*WooCommerce/gi, "Toko Online Pro")
      .replace(/WordPress\s+Visual\s+Builder/gi, "Visual Builder")
      .replace(/WordPress\s*&\s*Visual\s+Builder/gi, "Visual Builder Modern")
      .replace(/Menggunakan\s+Template\s+WordPress\s+Kami/gi, "Menggunakan Desain Website Kami")
      .replace(/Template\s+WordPress\s+Siap\s+Pakai/g, "Desain Website Siap Pakai")
      .replace(/Template\s+WordPress/g, "Desain Website")
      .replace(/template\s+WordPress/gi, "desain website")
      .replace(/website\s+WordPress/gi, "website")
      .replace(/\bWordPress\b/gi, "Web Modern")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function normalizeTemplateRow(row) {
    var name = String(row.name || row.title || "").trim();
    if (!name) return null;
    var rawCat = row.category || row.categoryLabel || row.category_label || "Company Profile";
    var cat = normalizeCategoryName(rawCat);
    var feats = Array.isArray(row.features) && row.features.length > 0
      ? row.features.filter(Boolean).map(function (x) { return cleanCopyNoWp(x); })
      : [
          "Listing Desain Siap Pakai",
          "100% Responsif di Smartphone & PC",
          "Integrasi WhatsApp CS Otomatis",
          "Optimasi SEO Google PageSpeed 95+"
        ];
    var demoRaw = row.demoUrl || row.demo_url || row.liveUrlMock || row.live_url_mock || "";
    var imgRaw = row.imageUrl || row.image_url || row.image || "";
    return {
      id: String(row.id || slugify(name)),
      name: name,
      category: cat,
      rawCategory: String(rawCat).trim(),
      badge: String(row.badge || (row.status === "Live" ? "Live" : "Baru")).trim(),
      description: cleanCopyNoWp(row.description || "Desain website profesional siap pakai dengan performa tinggi, gratis domain & hosting SSD."),
      features: feats,
      demoUrl: safeHttpUrl(demoRaw),
      imageUrl: safeImageUrl(imgRaw),
      cms: cleanCopyNoWp(row.cms || "Visual Builder")
    };
  }

  var portState = {
    items: [],
    activeCat: "all",
    search: "",
    view: "grouped",
    fetchedRemote: false,
    deepLinkHandled: false
  };

  function canonicalCatalogKey(name) {
    return String(name || "").toLowerCase().replace(/^\d+\s*[-–—]\s*/, "").replace(/\s+/g, " ").trim();
  }

  function mergeWithCuratedCatalog(extraRows) {
    var out = [];
    var seenFull = {};
    var seenCanon = {};

    DEFAULT_PORTFOLIO_ITEMS.forEach(function (d) {
      var norm = normalizeTemplateRow(d);
      if (!norm) return;
      var kFull = norm.name.toLowerCase();
      var kCanon = canonicalCatalogKey(norm.name);
      if (!seenFull[kFull]) {
        seenFull[kFull] = true;
        if (kCanon) seenCanon[kCanon] = true;
        out.push(norm);
      }
    });

    if (Array.isArray(extraRows)) {
      extraRows.forEach(function (r) {
        if (!r || r.status === "Draft") return;
        var norm = normalizeTemplateRow(r);
        if (!norm || !norm.demoUrl || /demo\.webhoster\.co\.id/i.test(norm.demoUrl)) return;
        var kFull = norm.name.toLowerCase();
        var kCanon = canonicalCatalogKey(norm.name);
        if (!seenFull[kFull] && (!kCanon || !seenCanon[kCanon])) {
          seenFull[kFull] = true;
          if (kCanon) seenCanon[kCanon] = true;
          out.push(norm);
        }
      });
    }
    return out;
  }

  function readLocalCatalogItems() {
    var extra = [];
    if (SITE_CONFIG && SITE_CONFIG.dataMode !== "static") {
      try {
        var rawT = localStorage.getItem("wh_templates_catalog");
        if (rawT) {
          var parsedT = JSON.parse(rawT);
          if (Array.isArray(parsedT) && parsedT.length > 0) extra = parsedT;
        }
      } catch (e) {}
    }
    return mergeWithCuratedCatalog(extra);
  }

  // --------------------------------------------------------------------------
  // SEMI-STATIC + DYNAMIC CONFIG ENGINE (1 Central JSON + Optional Live Supabase)
  // --------------------------------------------------------------------------
  var SITE_CONFIG = {
    dataMode: "static",
    loaded: false,
    promo: {
      enabled: true,
      badge: "PROMO",
      heroText: "Gratis Domain (.com / .my.id) + Hosting SSD",
      innerText: "Gratis Domain (.com / .my.id) + Hosting SSD — Siap Online",
      ctaLabel: "Lihat Paket",
      ctaHref: "/harga/",
      hargaTag: "Termasuk Semua Paket"
    }
  };
  var siteConfigFetchStarted = false;

  function catalogSig(arr) {
    if (!Array.isArray(arr)) return "";
    return arr.map(function (x) {
      return (x.id || "") + "|" + (x.name || "") + "|" + (x.category || "") + "|" + (x.badge || "") + "|" + (x.demoUrl || "") + "|" + (x.imageUrl || "");
    }).join(";");
  }

  function loadSiteConfigOnce() {
    if (siteConfigFetchStarted || typeof fetch === "undefined") return;
    siteConfigFetchStarted = true;
    var prevPromo = JSON.stringify(SITE_CONFIG.promo);
    var prevCatSig = catalogSig(DEFAULT_PORTFOLIO_ITEMS);
    fetch("/data/site-config.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) {
        if (!cfg || typeof cfg !== "object") return;
        SITE_CONFIG.loaded = true;
        SITE_CONFIG.dataMode = cfg.dataMode === "static" ? "static" : "hybrid";
        if (cfg.brand) {
          if (cfg.brand.whatsappPhone) WA_PHONE = String(cfg.brand.whatsappPhone).replace(/\D/g, "") || WA_PHONE;
          if (cfg.brand.whatsappDisplay) WA_DISPLAY = String(cfg.brand.whatsappDisplay);
        }
        if (cfg.promo && typeof cfg.promo === "object") {
          SITE_CONFIG.promo = Object.assign({}, SITE_CONFIG.promo, cfg.promo);
        }
        if (Array.isArray(cfg.pricing) && cfg.pricing.length > 0) {
          SITE_CONFIG.pricing = cfg.pricing;
        }
        if (Array.isArray(cfg.upcomingCategories)) {
          UPCOMING_CATEGORIES = cfg.upcomingCategories;
        }
        if (Array.isArray(cfg.portfolioCatalog) && cfg.portfolioCatalog.length > 0) {
          var nextSig = catalogSig(cfg.portfolioCatalog);
          DEFAULT_PORTFOLIO_ITEMS = cfg.portfolioCatalog;
          if (nextSig !== prevCatSig && (SITE_CONFIG.dataMode === "static" || portState.items.length === 0 || catalogSig(portState.items) === prevCatSig)) {
            portState.items = readLocalCatalogItems();
            if (isPortfolioRoute()) renderPortfolioHubContent();
            else if (isHomeRoute() && isStaticFastPage()) renderStaticHomePortfolioCards();
          }
        }
        window.__WH_SITE_CONFIG__ = SITE_CONFIG;
        // Update promo text in-place ONLY if config actually differs (ZERO CLS, ZERO remove+reinsert!)
        if (JSON.stringify(SITE_CONFIG.promo) !== prevPromo) {
          updatePromoInPlace();
        }
      })
      .catch(function () {});
  }

  function scheduleBackgroundSupabaseSync(onDone) {
    if (SITE_CONFIG.dataMode === "static" || portState.fetchedRemote) return;
    var triggered = false;
    function fire() {
      if (triggered) return;
      triggered = true;
      window.removeEventListener("scroll", fire);
      window.removeEventListener("pointerdown", fire);
      window.removeEventListener("keydown", fire);
      fetchLiveSupabaseCatalog(onDone);
    }
    if (isStaticFastPage()) {
      window.addEventListener("scroll", fire, { once: true, passive: true });
      window.addEventListener("pointerdown", fire, { once: true, passive: true });
      window.addEventListener("keydown", fire, { once: true, passive: true });
      setTimeout(fire, 4800);
    } else {
      runIdle(fire, 1500);
    }
  }

  function fetchLiveSupabaseCatalog(onDone) {
    if (SITE_CONFIG.dataMode === "static") return;
    if (portState.fetchedRemote || typeof fetch === "undefined") return;
    portState.fetchedRemote = true;
    var headers = { "apikey": SB_ANON, "Authorization": "Bearer " + SB_ANON };

    Promise.all([
      fetch(SB_URL + "/rest/v1/templates?select=*&order=created_at.desc", { headers: headers })
        .then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
      fetch(SB_URL + "/rest/v1/portfolios?select=*&order=created_at.desc", { headers: headers })
        .then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; })
    ]).then(function (results) {
      var tpls = Array.isArray(results[0]) ? results[0] : [];
      var ports = Array.isArray(results[1]) ? results[1] : [];
      var merged = mergeWithCuratedCatalog(tpls.concat(ports));
      if (merged.length > 0) {
        try { localStorage.setItem("wh_templates_catalog", JSON.stringify(merged)); } catch (e) {}
        if (catalogSig(merged) !== catalogSig(portState.items)) {
          portState.items = merged;
          if (onDone) onDone();
        }
      }
    }).catch(function () {});
  }

  function openPortfolioSpecModal(item) {
    if (!portSpecOverlay) {
      portSpecOverlay = document.createElement("div");
      portSpecOverlay.id = "wh-port-spec-modal";
      portSpecOverlay.className = "wh-overlay";
      portSpecOverlay.setAttribute("role", "dialog");
      portSpecOverlay.setAttribute("aria-modal", "true");
      portSpecOverlay.setAttribute("aria-label", "Detail & Spesifikasi Portofolio");

      var modal = document.createElement("div");
      modal.className = "wh-modal wh-spec-modal-wide";
      modal.innerHTML =
        '<div class="wh-modal-head">' +
          '<div><h2 class="wh-modal-title" id="wh-spec-title">Detail Desain</h2><p class="wh-modal-sub" id="wh-spec-sub">Spesifikasi & fitur lengkap desain siap pakai</p></div>' +
          '<button type="button" class="wh-close-btn" aria-label="Tutup">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="wh-modal-body" id="wh-spec-body"></div>';

      portSpecOverlay.appendChild(modal);
      portSpecOverlay.addEventListener("click", function (ev) {
        if (ev.target === portSpecOverlay) closeAllOverlays();
      });
      modal.querySelector(".wh-close-btn").addEventListener("click", closeAllOverlays);
      document.body.appendChild(portSpecOverlay);
    }

    var titleEl = document.getElementById("wh-spec-title");
    var subEl = document.getElementById("wh-spec-sub");
    var body = document.getElementById("wh-spec-body");
    if (!body) return;

    if (titleEl) titleEl.textContent = item.name;
    if (subEl) subEl.textContent = "Kategori " + item.category + " • " + item.cms;
    body.innerHTML = "";

    // Interactive Live Desktop (1280px) / Tablet (768px) / Mobile (390px) Website Preview
    var rawDemoHref = safeHttpUrl(item.demoUrl) || "";
    var demoHref = rawDemoHref
      ? "/templates/preview/?url=" + encodeURIComponent(rawDemoHref) + "&title=" + encodeURIComponent(item.name) + "&category=" + encodeURIComponent(item.category || "Otomotif")
      : "";
    var activeDev = "desktop";

    var devBar = document.createElement("div");
    devBar.className = "wh-dev-bar";

    var devTabs = document.createElement("div");
    devTabs.className = "wh-dev-tabs";
    devTabs.setAttribute("role", "group");
    devTabs.setAttribute("aria-label", "Mode tampilan perangkat");

    var devStage = document.createElement("div");
    devStage.className = "wh-dev-stage";
    devStage.setAttribute("data-device", "desktop");

    var devRight = document.createElement("div");
    devRight.className = "wh-dev-right";

    var mfBadge = document.createElement("span");
    mfBadge.className = "wh-dev-badge";
    mfBadge.innerHTML = '<i class="wh-dev-live-dot" aria-hidden="true"></i><span>Live Interaktif</span>';
    devRight.appendChild(mfBadge);

    var fullLink = null;
    if (demoHref) {
      fullLink = document.createElement("a");
      fullLink.href = demoHref;
      fullLink.target = "_blank";
      fullLink.rel = "noopener noreferrer";
      fullLink.className = "wh-dev-full-btn";
      fullLink.innerHTML = "<span>Layar Penuh</span>" + ICONS.external;
      devRight.appendChild(fullLink);
    }

    var devFrame = document.createElement("div");
    devFrame.className = "wh-dev-frame";

    // Browser / Device Chrome Bar (Desktop traffic lights + Mobile status bar + Clean truncated URL bar)
    var devChrome = document.createElement("div");
    devChrome.className = "wh-dev-chrome";
    devChrome.innerHTML = '<span>9:41</span><span class="wh-phone-notch" aria-hidden="true"></span><span>5G • 100%</span>';
    devFrame.appendChild(devChrome);

    var devUrl = document.createElement("div");
    devUrl.className = "wh-dev-urlbar";
    var cleanHost = (rawDemoHref || "demo.jasapembuatanwebsitesalesmobil.co.id").replace(/^https?:\/\//i, "");
    devUrl.innerHTML =
      '<span class="wh-dev-dots" aria-hidden="true"><i style="background:#EF4444"></i><i style="background:#F59E0B"></i><i style="background:#10B981"></i></span>' +
      '<span class="wh-dev-url-pill">' + ICONS.lock + '<span></span></span>' +
      '<span class="wh-dev-vp-chip" id="wh-dev-vp-chip">1280px</span>';
    devUrl.querySelector(".wh-dev-url-pill span").textContent = cleanHost;
    devFrame.appendChild(devUrl);

    var hero = document.createElement("div");
    hero.className = "wh-dev-screen";

    var iframeEl = null;
    var loaderEl = null;
    if (rawDemoHref) {
      loaderEl = document.createElement("div");
      loaderEl.className = "wh-dev-loader";
      loaderEl.innerHTML = '<span class="wh-dev-spin" aria-hidden="true"></span><span>Memuat tampilan live ' + item.name + '...</span>';
      hero.appendChild(loaderEl);

      iframeEl = document.createElement("iframe");
      iframeEl.id = "wh-spec-iframe";
      iframeEl.className = "wh-dev-iframe";
      iframeEl.title = "Pratinjau live " + item.name;
      iframeEl.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
      iframeEl.src = rawDemoHref;
      var loadGuard = setTimeout(function () {
        if (loaderEl) loaderEl.classList.add("wh-loaded");
      }, 4800);
      iframeEl.addEventListener("load", function () {
        clearTimeout(loadGuard);
        if (loaderEl) loaderEl.classList.add("wh-loaded");
      });
      hero.appendChild(iframeEl);
    } else if (item.imageUrl) {
      var img = document.createElement("img");
      img.src = item.imageUrl;
      img.alt = "Pratinjau " + item.name;
      img.loading = "eager";
      hero.appendChild(img);
    }
    devFrame.appendChild(hero);

    var homeBar = document.createElement("div");
    homeBar.className = "wh-dev-homebar";
    homeBar.setAttribute("aria-hidden", "true");
    homeBar.innerHTML = "<span></span>";
    devFrame.appendChild(homeBar);

    var VP_WIDTHS = { desktop: 1280, tablet: 768, mobile: 390 };
    function syncIframeScale() {
      if (!iframeEl || !hero) return;
      var targetW = VP_WIDTHS[activeDev] || 1280;
      var boxW = hero.clientWidth || 320;
      var boxH = hero.clientHeight || 420;
      var scale = Math.min(1, boxW / targetW);
      iframeEl.style.width = targetW + "px";
      iframeEl.style.height = Math.ceil(boxH / scale) + "px";
      iframeEl.style.transform = "scale(" + scale.toFixed(4) + ")";
      var chip = document.getElementById("wh-dev-vp-chip");
      if (chip) chip.textContent = targetW + "px";
    }

    [
      { id: "desktop", label: "Desktop", ico: ICONS.monitor },
      { id: "tablet", label: "Tablet", ico: ICONS.tablet },
      { id: "mobile", label: "Tampilan HP", ico: ICONS.smartphone }
    ].forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "wh-dev-btn";
      b.setAttribute("data-dev-mode", d.id);
      b.setAttribute("aria-pressed", String(d.id === "desktop"));
      b.innerHTML = d.ico + "<span>" + d.label + "</span>";
      b.addEventListener("click", function () {
        activeDev = d.id;
        devStage.setAttribute("data-device", d.id);
        var all = devTabs.querySelectorAll(".wh-dev-btn");
        for (var k = 0; k < all.length; k++) {
          all[k].setAttribute("aria-pressed", String(all[k].getAttribute("data-dev-mode") === d.id));
        }
        if (fullLink && demoHref) {
          fullLink.href = d.id === "desktop" ? demoHref : (demoHref + "&device=" + d.id);
        }
        requestAnimationFrame(syncIframeScale);
        setTimeout(syncIframeScale, 320);
      });
      devTabs.appendChild(b);
    });

    devBar.appendChild(devTabs);
    devBar.appendChild(devRight);
    body.appendChild(devBar);

    devStage.appendChild(devFrame);
    body.appendChild(devStage);

    window.__WH_SPEC_RESIZE__ = syncIframeScale;
    if (!window.__WH_SPEC_RESIZE_BOUND__) {
      window.__WH_SPEC_RESIZE_BOUND__ = true;
      window.addEventListener("resize", function () {
        if (typeof window.__WH_SPEC_RESIZE__ === "function") window.__WH_SPEC_RESIZE__();
      });
    }
    requestAnimationFrame(syncIframeScale);
    setTimeout(syncIframeScale, 160);

    // Chips row
    var chips = document.createElement("div");
    chips.className = "wh-spec-chips";
    [
      { text: item.category, accent: true },
      { text: item.badge || "Siap Pakai", accent: false },
      { text: item.cms, accent: false },
      { text: "Bebas Biaya Desain Template", accent: true }
    ].forEach(function (c) {
      var sp = document.createElement("span");
      sp.className = "wh-spec-chip" + (c.accent ? " wh-chip-accent" : "");
      sp.textContent = c.text;
      chips.appendChild(sp);
    });
    body.appendChild(chips);

    // Full description
    var desc = document.createElement("p");
    desc.className = "wh-spec-desc";
    desc.textContent = item.description;
    body.appendChild(desc);

    // Full features list
    var lbl1 = document.createElement("h4");
    lbl1.className = "wh-spec-label";
    lbl1.textContent = "Fitur Utama Desain Ini";
    body.appendChild(lbl1);

    var ul = document.createElement("ul");
    ul.className = "wh-spec-list";
    item.features.forEach(function (ft) {
      var li = document.createElement("li");
      li.innerHTML = ICONS.check;
      var s = document.createElement("span");
      s.textContent = ft;
      li.appendChild(s);
      ul.appendChild(li);
    });
    body.appendChild(ul);

    // Package inclusions
    var lbl2 = document.createElement("h4");
    lbl2.className = "wh-spec-label";
    lbl2.textContent = "Sudah Termasuk Dalam Paket All-in-One";
    body.appendChild(lbl2);

    var incl = document.createElement("div");
    incl.className = "wh-spec-chips";
    incl.style.marginBottom = "18px";
    ["Gratis Domain .my.id / .com", "Web Hosting SSD Cepat", "Sertifikat SSL Grade A+", "Panduan Edit Mandiri Tanpa Koding"].forEach(function (t) {
      var sp = document.createElement("span");
      sp.className = "wh-spec-chip";
      sp.textContent = t;
      incl.appendChild(sp);
    });
    body.appendChild(incl);

    // Action buttons
    var acts = document.createElement("div");
    acts.className = "wh-spec-actions";

    if (demoHref) {
      var aDemo = document.createElement("a");
      aDemo.href = demoHref;
      aDemo.target = "_blank";
      aDemo.rel = "noopener noreferrer";
      aDemo.className = "wh-port-btn-sec";
      aDemo.innerHTML = ICONS.eye + "<span>Buka Live Demo</span>";
      acts.appendChild(aDemo);

      var btnQr = document.createElement("button");
      btnQr.type = "button";
      btnQr.className = "wh-port-btn-sec";
      btnQr.innerHTML = ICONS.qr + "<span>QR HP</span>";
      btnQr.addEventListener("click", function () {
        closeAllOverlays();
        openQrModal(item.name, rawDemoHref || demoHref, window.location.origin + demoHref);
      });
      acts.appendChild(btnQr);
    }

    var favKey = item.name.toLowerCase();
    var btnFav = document.createElement("button");
    btnFav.type = "button";
    btnFav.className = "wh-port-btn-sec";
    var updateModalFavBtn = function () {
      var on = isFavorited(favKey);
      btnFav.setAttribute("aria-pressed", String(on));
      btnFav.innerHTML = ICONS.heart + "<span>" + (on ? "Tersimpan" : "Favorit") + "</span>";
    };
    updateModalFavBtn();
    btnFav.addEventListener("click", function () {
      toggleFavorite({
        key: favKey,
        name: item.name,
        category: item.category,
        demoUrl: item.demoUrl || ""
      });
      updateModalFavBtn();
    });
    acts.appendChild(btnFav);

    var aOrder = document.createElement("a");
    aOrder.href = "/harga/?template=" + encodeURIComponent(item.name) + "#paket-harga";
    aOrder.className = "wh-port-btn-cta";
    aOrder.innerHTML = "<span>Lihat Paket Harga &amp; Order</span>" + ICONS.arrowRight;
    acts.appendChild(aOrder);

    body.appendChild(acts);
    portSpecOverlay.classList.add("wh-open");
    document.body.style.overflow = "hidden";
  }

  function buildPortfolioCard(item) {
    var card = document.createElement("article");
    card.className = "wh-port-card wh-spot-card";
    card.setAttribute("data-item-id", item.id);
    card.setAttribute("data-cat", item.category);

    // 1. Browser Chrome Bar
    var chrome = document.createElement("div");
    chrome.className = "wh-port-chrome";

    var dots = document.createElement("div");
    dots.className = "wh-port-dots";
    dots.innerHTML = '<i style="background:#EF4444;opacity:.75"></i><i style="background:#F59E0B;opacity:.75"></i><i style="background:#10B981;opacity:.75"></i>';

    var urlPill = document.createElement("div");
    urlPill.className = "wh-port-url-pill";
    urlPill.innerHTML = ICONS.lock;
    var urlSpan = document.createElement("span");
    var hostLabel = item.demoUrl ? item.demoUrl.replace(/^https?:\/\//i, "") : "demo.jasapembuatanwebsitesalesmobil.co.id";
    urlSpan.textContent = hostLabel;
    urlPill.appendChild(urlSpan);

    var catMini = document.createElement("span");
    catMini.className = "wh-port-cat-mini";
    catMini.textContent = item.category;

    chrome.appendChild(dots);
    chrome.appendChild(urlPill);
    chrome.appendChild(catMini);
    card.appendChild(chrome);

    // 2. Preview Media Stage
    var media = document.createElement("div");
    media.className = "wh-port-media";
    media.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest(".wh-fav-btn")) return;
      openPortfolioSpecModal(item);
    });

    if (item.imageUrl) {
      var img = document.createElement("img");
      img.src = item.imageUrl;
      img.alt = item.name;
      img.width = 640;
      img.height = 400;
      img.loading = "lazy";
      img.decoding = "async";
      img.setAttribute("fetchpriority", "low");
      img.addEventListener("error", function () {
        img.classList.add("wh-img-broken");
        media.classList.add("wh-img-fallback");
      });
      media.appendChild(img);
    } else {
      var ph = document.createElement("div");
      ph.className = "wh-port-media-placeholder";
      var icoKey = (CATEGORY_META[item.category] && CATEGORY_META[item.category].icon) || "layers";
      ph.innerHTML = (ICONS[icoKey] || ICONS.layers);
      var phSpan = document.createElement("span");
      phSpan.textContent = item.name;
      ph.appendChild(phSpan);
      media.appendChild(ph);
    }

    var badgeTl = document.createElement("span");
    badgeTl.className = "wh-port-badge-tl";
    badgeTl.setAttribute("aria-hidden", "true");
    badgeTl.textContent = item.category;
    media.appendChild(badgeTl);

    if (item.badge) {
      var badgeTr = document.createElement("span");
      badgeTr.className = "wh-port-badge-tr";
      badgeTr.setAttribute("aria-hidden", "true");
      badgeTr.textContent = item.badge;
      media.appendChild(badgeTr);
    }

    // Wishlist Heart button on card media
    var favKey = item.name.toLowerCase();
    var favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = "wh-fav-btn wh-fav-bottom";
    favBtn.setAttribute("data-wh-injected", "fav-btn");
    favBtn.setAttribute("data-fav-key", favKey);
    favBtn.innerHTML = ICONS.heart;
    favBtn.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      toggleFavorite({
        key: favKey,
        name: item.name,
        category: item.category,
        demoUrl: item.demoUrl || ""
      });
    });
    media.appendChild(favBtn);
    card.appendChild(media);

    // 3. Body
    var body = document.createElement("div");
    body.className = "wh-port-body";

    var metaRow = document.createElement("div");
    metaRow.className = "wh-port-meta-row";
    var cmsSpan = document.createElement("span");
    cmsSpan.className = "wh-port-cms";
    cmsSpan.textContent = item.cms;
    var incTag = document.createElement("span");
    incTag.className = "wh-port-tag";
    incTag.textContent = "Siap Online";
    metaRow.appendChild(cmsSpan);
    metaRow.appendChild(incTag);
    body.appendChild(metaRow);

    var h3 = document.createElement("h3");
    h3.className = "wh-port-title";
    h3.textContent = item.name;
    body.appendChild(h3);

    var desc = document.createElement("p");
    desc.className = "wh-port-desc";
    desc.textContent = item.description;
    body.appendChild(desc);

    var featUl = document.createElement("ul");
    featUl.className = "wh-port-feats";
    item.features.slice(0, 3).forEach(function (f) {
      var li = document.createElement("li");
      li.innerHTML = ICONS.check;
      var fs = document.createElement("span");
      fs.textContent = f;
      li.appendChild(fs);
      featUl.appendChild(li);
    });
    body.appendChild(featUl);

    // 4. Footer Actions
    var foot = document.createElement("div");
    foot.className = "wh-port-foot";

    var row1 = document.createElement("div");
    row1.className = "wh-port-foot-row";

    var btnDetail = document.createElement("button");
    btnDetail.type = "button";
    btnDetail.className = "wh-port-btn-sec";
    btnDetail.setAttribute("data-spec-open", "1");
    btnDetail.innerHTML = ICONS.layers + "<span>Detail &amp; Fitur</span>";
    btnDetail.addEventListener("click", function () {
      openPortfolioSpecModal(item);
    });
    row1.appendChild(btnDetail);

    if (item.demoUrl) {
      var prevHref = "/templates/preview/?url=" + encodeURIComponent(item.demoUrl) +
        "&title=" + encodeURIComponent(item.name) +
        "&category=" + encodeURIComponent(item.category || "Otomotif");
      var aDemo = document.createElement("a");
      aDemo.href = prevHref;
      aDemo.target = "_blank";
      aDemo.rel = "noopener noreferrer";
      aDemo.className = "wh-port-btn-sec";
      aDemo.innerHTML = ICONS.eye + "<span>Live Demo</span>";
      row1.appendChild(aDemo);
    } else {
      var btnQr = document.createElement("button");
      btnQr.type = "button";
      btnQr.className = "wh-port-btn-sec";
      btnQr.innerHTML = ICONS.external + "<span>Info Paket</span>";
      btnQr.addEventListener("click", function () {
        window.location.href = "/harga/?template=" + encodeURIComponent(item.name) + "#paket-harga";
      });
      row1.appendChild(btnQr);
    }
    foot.appendChild(row1);

    var cta = document.createElement("a");
    cta.href = "/harga/?template=" + encodeURIComponent(item.name) + "#paket-harga";
    cta.className = "wh-port-btn-cta";
    cta.innerHTML = "<span>Pesan Paket Desain Ini</span>" + ICONS.arrowRight;
    foot.appendChild(cta);

    body.appendChild(foot);
    card.appendChild(body);
    return card;
  }

  var portRenderGen = 0;

  function renderPortfolioHubContent() {
    var tabsHost = document.getElementById("wh-port-tabs");
    var summaryHost = document.getElementById("wh-port-summary");
    var resultsHost = document.getElementById("wh-port-results");
    var clearBtn = document.getElementById("wh-port-search-clear");
    if (!tabsHost || !resultsHost) return;
    var ssrWrap = document.querySelector('[data-wh-injected="portfolio-hub"][data-wh-ssr="1"]');
    if (ssrWrap) ssrWrap.removeAttribute("data-wh-ssr");
    var myGen = ++portRenderGen;

    var allItems = portState.items;
    var q = portState.search.trim().toLowerCase();

    if (clearBtn) clearBtn.style.display = q ? "inline-flex" : "none";

    // Build ordered category list with total counts + pending On Progress categories
    var catCounts = {};
    allItems.forEach(function (it) {
      catCounts[it.category] = (catCounts[it.category] || 0) + 1;
    });
    var orderedCats = Object.keys(catCounts).sort(function (a, b) {
      return catCounts[b] - catCounts[a] || a.localeCompare(b);
    });
    var upcomingList = getPendingUpcomingCategories(catCounts);
    var activeUpcoming = upcomingList.find(function (u) { return u.name === portState.activeCat; }) || null;

    if (portState.activeCat !== "all" && !catCounts[portState.activeCat] && !activeUpcoming) {
      portState.activeCat = "all";
    }

    // Render Category Tabs (live categories + On Progress categories)
    tabsHost.innerHTML = "";
    if (orderedCats.length + upcomingList.length <= 1) {
      tabsHost.style.display = "none";
    } else {
      tabsHost.style.display = "";
      var tabDefs = [{ key: "all", label: "Semua Jenis", count: allItems.length, icon: "layers", upcoming: false }];
      orderedCats.forEach(function (catName) {
        var ico = (CATEGORY_META[catName] && CATEGORY_META[catName].icon) || "layers";
        tabDefs.push({ key: catName, label: catName, count: catCounts[catName], icon: ico, upcoming: false });
      });
      upcomingList.forEach(function (u) {
        tabDefs.push({ key: u.name, label: u.name, status: u.status || "On Progress", icon: u.icon || "layers", upcoming: true });
      });

      tabDefs.forEach(function (td) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "wh-port-tab" + (td.upcoming ? " wh-port-tab-soon" : "");
        b.setAttribute("data-port-cat", td.key);
        b.setAttribute("aria-pressed", String(portState.activeCat === td.key));
        b.innerHTML = (ICONS[td.icon] || ICONS.layers);
        var lbl = document.createElement("span");
        lbl.textContent = td.label;
        b.appendChild(lbl);
        if (td.upcoming) {
          var st = document.createElement("span");
          st.className = "wh-port-tab-status";
          st.textContent = td.status;
          b.appendChild(st);
        } else {
          var cnt = document.createElement("span");
          cnt.className = "wh-port-tab-count";
          cnt.textContent = String(td.count);
          b.appendChild(cnt);
        }
        b.addEventListener("click", function () {
          portState.activeCat = td.key;
          renderPortfolioHubContent();
        });
        tabsHost.appendChild(b);
      });
    }

    // Update View Toggle Buttons
    var vBtns = document.querySelectorAll(".wh-port-view-btn");
    for (var vi = 0; vi < vBtns.length; vi++) {
      vBtns[vi].setAttribute("aria-pressed", String(vBtns[vi].getAttribute("data-view") === portState.view));
    }

    // Dedicated honest On Progress view when an upcoming category tab is selected
    if (activeUpcoming) {
      if (summaryHost) {
        summaryHost.innerHTML = 'Kategori <strong>' + activeUpcoming.name + '</strong> • Status <strong>' + (activeUpcoming.status || "On Progress") + '</strong>';
      }
      resultsHost.innerHTML = "";
      resultsHost.appendChild(buildUpcomingSpotlightEl(activeUpcoming, allItems.length));
      syncFavoriteUI();
      handlePortfolioDeepLink();
      return;
    }

    // Filter live items
    var filtered = allItems.filter(function (it) {
      if (portState.activeCat !== "all" && it.category !== portState.activeCat) return false;
      if (!q) return true;
      var hay = (it.name + " " + it.category + " " + it.rawCategory + " " + it.badge + " " + it.description + " " + it.features.join(" ")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    var matchedUpcoming = q
      ? upcomingList.filter(function (u) { return (u.name + " " + (u.description || "") + " on progress").toLowerCase().indexOf(q) !== -1; })
      : (portState.activeCat === "all" ? upcomingList : []);

    // Compute visible groups
    var groupMap = {};
    filtered.forEach(function (it) {
      if (!groupMap[it.category]) groupMap[it.category] = [];
      groupMap[it.category].push(it);
    });
    var visibleCats = Object.keys(groupMap).sort(function (a, b) {
      return groupMap[b].length - groupMap[a].length || a.localeCompare(b);
    });

    if (summaryHost) {
      if (portState.activeCat === "all" && !q && upcomingList.length > 0) {
        summaryHost.innerHTML = 'Menampilkan <strong>' + filtered.length + ' Desain Siap Pakai</strong> • <strong>' + upcomingList.length + ' Kategori On Progress</strong>';
      } else if (filtered.length === 0 && matchedUpcoming.length > 0) {
        summaryHost.innerHTML = 'Menampilkan <strong>' + matchedUpcoming.length + ' Kategori On Progress</strong> yang cocok';
      } else if (visibleCats.length === 1) {
        summaryHost.innerHTML = 'Menampilkan <strong>' + filtered.length + ' Desain</strong> • Kategori <strong>' + visibleCats[0] + '</strong>';
      } else {
        summaryHost.innerHTML = 'Menampilkan <strong>' + filtered.length + ' Desain</strong> dalam <strong>' + visibleCats.length + ' Kategori</strong>';
      }
    }

    resultsHost.innerHTML = "";

    if (filtered.length === 0 && matchedUpcoming.length > 0) {
      var upWrap = document.createElement("div");
      upWrap.className = "wh-port-groups";
      upWrap.appendChild(buildUpcomingGroupEl(matchedUpcoming));
      resultsHost.appendChild(upWrap);
      syncFavoriteUI();
      return;
    }

    if (filtered.length === 0) {
      var emp = document.createElement("div");
      emp.className = "wh-port-empty";
      var eh = document.createElement("h3");
      eh.textContent = "Desain Tidak Ditemukan";
      var ep = document.createElement("p");
      ep.textContent = 'Tidak ada portofolio yang cocok dengan pencarian "' + portState.search.trim() + '".';
      var resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "wh-port-btn-cta";
      resetBtn.style.width = "auto";
      resetBtn.style.padding = "0 20px";
      resetBtn.textContent = "Tampilkan Semua Portofolio";
      resetBtn.addEventListener("click", function () {
        portState.search = "";
        portState.activeCat = "all";
        var inp = document.getElementById("wh-port-search");
        if (inp) inp.value = "";
        renderPortfolioHubContent();
      });
      emp.appendChild(eh);
      emp.appendChild(ep);
      emp.appendChild(resetBtn);
      resultsHost.appendChild(emp);
      syncFavoriteUI();
      return;
    }

    if (portState.view === "grid") {
      var flatGrid = document.createElement("div");
      flatGrid.className = "wh-port-grid";
      resultsHost.appendChild(flatGrid);
      var fIdx = 0;
      function appendFlatBatch() {
        if (myGen !== portRenderGen) return;
        var frag = document.createDocumentFragment();
        for (var n = 0; n < 3 && fIdx < filtered.length; n++, fIdx++) {
          frag.appendChild(buildPortfolioCard(filtered[fIdx]));
        }
        flatGrid.appendChild(frag);
        if (fIdx < filtered.length) {
          setTimeout(appendFlatBatch, 16);
        } else {
          syncFavoriteUI();
          handlePortfolioDeepLink();
        }
      }
      setTimeout(appendFlatBatch, 0);
      return;
    } else {
      var groupsWrap = document.createElement("div");
      groupsWrap.className = "wh-port-groups";
      resultsHost.appendChild(groupsWrap);

      var gIdx = 0;
      function appendNextGroup() {
        if (myGen !== portRenderGen) return;
        if (gIdx >= visibleCats.length) {
          if (matchedUpcoming.length > 0) {
            groupsWrap.appendChild(buildUpcomingGroupEl(matchedUpcoming));
          }
          syncFavoriteUI();
          handlePortfolioDeepLink();
          return;
        }
        var catName = visibleCats[gIdx++];
        var list = groupMap[catName];
        var meta = CATEGORY_META[catName] || {
          icon: "layers",
          sub: "Koleksi desain website siap pakai untuk kategori " + catName + "."
        };

        var grp = document.createElement("div");
        grp.className = "wh-port-group";
        grp.setAttribute("data-port-group", slugify(catName));

        var head = document.createElement("div");
        head.className = "wh-port-group-head";

        var left = document.createElement("div");
        left.className = "wh-port-group-left";

        var icoBox = document.createElement("div");
        icoBox.className = "wh-port-group-ico";
        icoBox.innerHTML = ICONS[meta.icon] || ICONS.layers;

        var titleWrap = document.createElement("div");
        var h2 = document.createElement("h2");
        h2.className = "wh-port-group-title";
        h2.textContent = catName;
        var sub = document.createElement("p");
        sub.className = "wh-port-group-sub";
        sub.textContent = meta.sub;
        titleWrap.appendChild(h2);
        titleWrap.appendChild(sub);

        left.appendChild(icoBox);
        left.appendChild(titleWrap);

        var right = document.createElement("div");
        right.className = "wh-port-group-right";
        var pill = document.createElement("span");
        pill.className = "wh-port-group-pill";
        pill.textContent = list.length + " Desain";
        right.appendChild(pill);

        if (orderedCats.length > 1) {
          var focusBtn = document.createElement("button");
          focusBtn.type = "button";
          focusBtn.className = "wh-port-group-action";
          if (portState.activeCat === catName) {
            focusBtn.textContent = "Lihat semua kategori";
            focusBtn.addEventListener("click", function () {
              portState.activeCat = "all";
              renderPortfolioHubContent();
            });
          } else {
            focusBtn.textContent = "Fokus kategori ini →";
            focusBtn.addEventListener("click", function () {
              portState.activeCat = catName;
              renderPortfolioHubContent();
              var hub = document.querySelector(".wh-port-root");
              if (hub) hub.scrollIntoView({ behavior: "smooth", block: "start" });
            });
          }
          right.appendChild(focusBtn);
        }

        head.appendChild(left);
        head.appendChild(right);
        grp.appendChild(head);

        var grid = document.createElement("div");
        grid.className = "wh-port-grid";
        list.forEach(function (it) {
          grid.appendChild(buildPortfolioCard(it));
        });
        grp.appendChild(grid);
        groupsWrap.appendChild(grp);
        if (gIdx < visibleCats.length) {
          setTimeout(appendNextGroup, 16);
        } else {
          if (matchedUpcoming.length > 0) {
            groupsWrap.appendChild(buildUpcomingGroupEl(matchedUpcoming));
          }
          syncFavoriteUI();
          handlePortfolioDeepLink();
        }
      }
      setTimeout(appendNextGroup, 0);
      return;
    }

    syncFavoriteUI();
    handlePortfolioDeepLink();
  }

  function handlePortfolioDeepLink() {
    if (portState.deepLinkHandled || !portState.items.length) return;
    var params = new URLSearchParams(window.location.search);
    var reqCat = params.get("kategori");
    var reqItem = params.get("item");
    if (!reqCat && !reqItem) {
      portState.deepLinkHandled = true;
      return;
    }

    if (reqCat && portState.activeCat === "all") {
      var normCat = normalizeCategoryName(reqCat);
      var matchLive = portState.items.some(function (x) { return x.category.toLowerCase() === normCat.toLowerCase(); });
      var matchUp = UPCOMING_CATEGORIES.find(function (u) { return u.name.toLowerCase() === normCat.toLowerCase(); });
      if (matchLive || matchUp) {
        portState.activeCat = matchUp ? matchUp.name : normCat;
        portState.deepLinkHandled = true;
        renderPortfolioHubContent();
        return;
      }
    }

    if (reqItem) {
      var needle = reqItem.toLowerCase().trim();
      var hit = portState.items.find(function (x) {
        return x.name.toLowerCase() === needle || x.id.toLowerCase() === needle || x.name.toLowerCase().indexOf(needle) !== -1;
      });
      if (hit) {
        portState.deepLinkHandled = true;
        setTimeout(function () { openPortfolioSpecModal(hit); }, 180);
      }
    } else {
      portState.deepLinkHandled = true;
    }
  }

  function mountPortfolioHub() {
    if (!isPortfolioRoute() || isAdminRoute()) {
      portState.deepLinkHandled = false;
      return;
    }
    var main = document.querySelector("main");
    if (!main) return;

    // Locate React's old filter + empty gallery sections (Section 1 & Section 2 inside main > div)
    var sections = main.querySelectorAll("section:not(.wh-port-root)");
    if (sections.length < 3) return;

    // Hide old React filter bar (sections[1]) and old grid/empty box (sections[2]) without removing from React tree
    [sections[1], sections[2]].forEach(function (sec) {
      if (sec && sec.getAttribute("data-wh-replaced-port") !== "1") {
        sec.setAttribute("data-wh-replaced-port", "1");
      }
    });

    if (main.querySelector('[data-wh-injected="portfolio-hub"]')) {
      var ssrRoot = main.querySelector('[data-wh-injected="portfolio-hub"]');
      if (ssrRoot.getAttribute("data-wh-ssr") === "1" && ssrRoot.getAttribute("data-wh-bound") !== "1") {
        ssrRoot.setAttribute("data-wh-bound", "1");
        portState.items = readLocalCatalogItems();

        var ssrSearch = document.getElementById("wh-port-search");
        var ssrClear = document.getElementById("wh-port-search-clear");
        if (ssrSearch) {
          ssrSearch.addEventListener("input", function () {
            portState.search = ssrSearch.value;
            renderPortfolioHubContent();
          });
        }
        if (ssrClear) {
          ssrClear.addEventListener("click", function () {
            portState.search = "";
            if (ssrSearch) { ssrSearch.value = ""; ssrSearch.focus(); }
            renderPortfolioHubContent();
          });
        }
        var ssrViewBtns = ssrRoot.querySelectorAll(".wh-port-view-btn");
        for (var sv = 0; sv < ssrViewBtns.length; sv++) {
          ssrViewBtns[sv].addEventListener("click", function (ev) {
            portState.view = ev.currentTarget.getAttribute("data-view") || "grouped";
            renderPortfolioHubContent();
          });
        }
        // Delegated click handler on SSR tabs & cards (zero DOM rebuild on initial load!)
        var ssrTabs = document.getElementById("wh-port-tabs");
        if (ssrTabs) {
          ssrTabs.addEventListener("click", function (ev) {
            var tb = ev.target && ev.target.closest ? ev.target.closest(".wh-port-tab") : null;
            if (!tb || ssrRoot.getAttribute("data-wh-ssr") !== "1") return;
            ssrRoot.removeAttribute("data-wh-ssr");
            portState.activeCat = tb.getAttribute("data-port-cat") || "all";
            renderPortfolioHubContent();
          });
        }
        var ssrRes = document.getElementById("wh-port-results");
        if (ssrRes) {
          ssrRes.addEventListener("click", function (ev) {
            if (ssrRoot.getAttribute("data-wh-ssr") !== "1") return;
            var t = ev.target;
            var favB = t && t.closest ? t.closest(".wh-fav-btn") : null;
            if (favB) {
              ev.preventDefault();
              ev.stopPropagation();
              var cardEl = favB.closest(".wh-port-card");
              var cid = cardEl ? cardEl.getAttribute("data-item-id") : "";
              var hitF = portState.items.find(function (x) { return x.id === cid; });
              if (hitF) {
                toggleFavorite({
                  key: hitF.name.toLowerCase(),
                  name: hitF.name,
                  category: hitF.category,
                  demoUrl: hitF.demoUrl || ""
                });
              }
              return;
            }
            var focusB = t && t.closest ? t.closest(".wh-port-group-action") : null;
            if (focusB) {
              var catAttr = focusB.getAttribute("data-focus-cat") || "all";
              ssrRoot.removeAttribute("data-wh-ssr");
              portState.activeCat = catAttr;
              renderPortfolioHubContent();
              ssrRoot.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
              return;
            }
            var detB = t && t.closest ? t.closest(".wh-port-btn-sec[data-spec-open='1'], .wh-port-media") : null;
            if (detB) {
              var cardE = detB.closest(".wh-port-card");
              var itemId = cardE ? cardE.getAttribute("data-item-id") : "";
              var hit = portState.items.find(function (x) { return x.id === itemId; });
              if (hit) openPortfolioSpecModal(hit);
            }
          });
        }

        syncFavoriteUI();
        handlePortfolioDeepLink();
        scheduleBackgroundSupabaseSync(function () {
          ssrRoot.removeAttribute("data-wh-ssr");
          renderPortfolioHubContent();
        });
      }
      return;
    }

    portState.items = readLocalCatalogItems();

    var root = document.createElement("section");
    root.className = "wh-port-root";
    root.setAttribute("data-wh-injected", "portfolio-hub");

    var inner = document.createElement("div");
    inner.className = "wh-port-inner";

    // Toolbar
    var toolbar = document.createElement("div");
    toolbar.className = "wh-port-toolbar";
    toolbar.innerHTML =
      '<div class="wh-port-bar-top">' +
        '<div class="wh-port-search-wrap">' +
          ICONS.search +
          '<input id="wh-port-search" type="search" class="wh-port-search" aria-label="Cari nama desain, jenis usaha, atau fitur" placeholder="Cari nama desain, jenis usaha, atau fitur..." autocomplete="off" />' +
          '<button id="wh-port-search-clear" type="button" class="wh-port-search-clear" aria-label="Hapus pencarian" style="display:none">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="wh-port-bar-meta">' +
          '<span id="wh-port-summary" class="wh-port-summary"></span>' +
          '<div class="wh-port-view-toggle" role="group" aria-label="Mode Tampilan">' +
            '<button type="button" class="wh-port-view-btn" data-view="grouped" aria-pressed="true">' + ICONS.layers + '<span>Dikelompokkan</span></button>' +
            '<button type="button" class="wh-port-view-btn" data-view="grid" aria-pressed="false">' + ICONS.grid + '<span>Semua Grid</span></button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div id="wh-port-tabs" class="wh-port-tabs" role="group" aria-label="Filter Jenis Portofolio"></div>';

    var results = document.createElement("div");
    results.id = "wh-port-results";

    inner.appendChild(toolbar);
    inner.appendChild(results);
    root.appendChild(inner);

    sections[1].parentNode.insertBefore(root, sections[1]);

    // Bind search & view switcher
    var searchInput = document.getElementById("wh-port-search");
    var clearBtn = document.getElementById("wh-port-search-clear");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        portState.search = searchInput.value;
        renderPortfolioHubContent();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        portState.search = "";
        if (searchInput) { searchInput.value = ""; searchInput.focus(); }
        renderPortfolioHubContent();
      });
    }
    var viewBtns = toolbar.querySelectorAll(".wh-port-view-btn");
    for (var i = 0; i < viewBtns.length; i++) {
      viewBtns[i].addEventListener("click", function (ev) {
        portState.view = ev.currentTarget.getAttribute("data-view") || "grouped";
        renderPortfolioHubContent();
      });
    }

    renderPortfolioHubContent();
    scheduleBackgroundSupabaseSync(function () {
      renderPortfolioHubContent();
    });
  }

  // --------------------------------------------------------------------------
  // MOUNT 8: Landing Page #portofolio WOW 3D Tilt + Hover Pill + Quick Filter
  // --------------------------------------------------------------------------
  var lpTiltBound = false;
  var lpFilterState = "all";
  var lpExpanded = false;
  var LP_INITIAL_LIMIT = 6;

  function bindLandingPortfolioTilt() {
    if (lpTiltBound) return;
    lpTiltBound = true;
    var activeCard = null;
    var tiltTicking = false;
    var ptrX = 0, ptrY = 0;

    function resetCard(card) {
      if (!card) return;
      card.classList.remove("wh-tilt-active");
      card.style.transform = "";
    }

    document.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch" || prefersReducedMotion()) return;
      if (window.matchMedia && !window.matchMedia("(hover: hover)").matches) return;
      var card = e.target && e.target.closest ? e.target.closest("section#portofolio .grid > a") : null;
      if (card !== activeCard) {
        resetCard(activeCard);
        activeCard = card;
        if (activeCard) activeCard.classList.add("wh-tilt-active");
      }
      if (!activeCard) return;
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (!tiltTicking) {
        tiltTicking = true;
        window.requestAnimationFrame(function () {
          tiltTicking = false;
          if (!activeCard) return;
          var r = activeCard.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) return;
          var nx = (ptrX - r.left) / r.width;
          var ny = (ptrY - r.top) / r.height;
          var rx = (0.5 - ny) * 4.8;   // refined studio ±2.4 deg vertical tilt
          var ry = (nx - 0.5) * 6.0;   // refined studio ±3.0 deg horizontal tilt
          activeCard.style.transform =
            "translateY(-6px) scale(1.01) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
          activeCard.style.setProperty("--wh-gx", (nx * 100).toFixed(1) + "%");
          activeCard.style.setProperty("--wh-gy", (ny * 100).toFixed(1) + "%");
        });
      }
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
      resetCard(activeCard);
      activeCard = null;
    });
  }

  function applyLandingPortfolioFilter(grid, catKey, animate) {
    lpFilterState = catKey;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(":scope > a"));
    var matchedCount = 0;
    var visibleIdx = 0;
    cards.forEach(function (card) {
      var cCat = card.getAttribute("data-wh-lp-cat") || "";
      var match = catKey === "all" || cCat === catKey;
      card.classList.toggle("wh-lp-hidden", !match);
      if (match) {
        matchedCount++;
        var shouldCollapse = catKey === "all" && !lpExpanded && matchedCount > LP_INITIAL_LIMIT;
        card.classList.toggle("wh-lp-collapsed", shouldCollapse);
        if (!shouldCollapse && animate) {
          card.classList.remove("wh-lp-enter");
          void card.offsetWidth;
          card.style.animationDelay = Math.min(visibleIdx * 50, 220) + "ms";
          card.classList.add("wh-lp-enter");
        }
        if (!shouldCollapse) visibleIdx++;
      } else {
        card.classList.remove("wh-lp-collapsed");
      }
    });

    var sec = grid.closest("section#portofolio");
    if (!sec) return;
    var bar = sec.querySelector('[data-wh-injected="lp-port-bar"]');
    if (bar) {
      var tabs = bar.querySelectorAll(".wh-lp-port-tab");
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].setAttribute("aria-pressed", String(tabs[i].getAttribute("data-lp-cat") === catKey));
      }
    }

    // Update or mount Expand / View All bar below the grid when > 6 items
    var moreBar = sec.querySelector('[data-wh-injected="lp-port-more"]');
    var showExpand = catKey === "all" && matchedCount > LP_INITIAL_LIMIT;
    if (showExpand) {
      if (!moreBar) {
        moreBar = document.createElement("div");
        moreBar.className = "wh-lp-port-more";
        moreBar.setAttribute("data-wh-injected", "lp-port-more");

        var toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "wh-lp-more-btn";
        toggleBtn.setAttribute("data-wh-more-toggle", "1");
        toggleBtn.addEventListener("click", function () {
          lpExpanded = !lpExpanded;
          applyLandingPortfolioFilter(grid, lpFilterState, true);
          if (!lpExpanded) {
            sec.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
          }
        });

        var allLink = document.createElement("a");
        allLink.href = "/portofolio/";
        allLink.className = "wh-lp-more-btn wh-lp-more-primary";
        allLink.innerHTML = "<span>Jelajahi Portofolio per Kategori</span>" + ICONS.arrowRight;

        moreBar.appendChild(toggleBtn);
        moreBar.appendChild(allLink);
        grid.parentNode.insertBefore(moreBar, grid.nextSibling);
      }
      var btn = moreBar.querySelector('[data-wh-more-toggle="1"]');
      if (btn) {
        var nextLabel = lpExpanded
          ? "Ringkas ke " + LP_INITIAL_LIMIT + " Desain Pilihan"
          : "Tampilkan Semua (" + matchedCount + " Desain)";
        if (btn.textContent !== nextLabel) btn.textContent = nextLabel;
      }
      moreBar.style.display = "flex";
    } else if (moreBar) {
      moreBar.style.display = "none";
    }
  }

  function mountLandingPortfolioWow() {
    if (!isHomeRoute() || isAdminRoute()) return;
    var sec = document.querySelector("section#portofolio");
    if (!sec) return;
    var grid = sec.querySelector(".grid");
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(":scope > a"));
    if (!cards.length) return;

    // 1. Tag every card with normalized category + inject crisp floating hover preview pill inside thumbnail
    var catCounts = {};
    cards.forEach(function (card) {
      var media = card.querySelector(".aspect-\\[16\\/10\\]");
      var catBadge = media ? media.querySelector(".absolute.top-3.left-3") : null;
      var catName = normalizeCategoryName((catBadge && catBadge.textContent) || card.getAttribute("data-wh-lp-cat") || "Company Profile");
      if (card.getAttribute("data-wh-lp-cat") !== catName) {
        card.setAttribute("data-wh-lp-cat", catName);
      }
      catCounts[catName] = (catCounts[catName] || 0) + 1;

      if (media && !media.querySelector('[data-wh-injected="lp-hover-pill"]')) {
        var pill = document.createElement("div");
        pill.className = "wh-lp-hover-pill";
        pill.setAttribute("data-wh-injected", "lp-hover-pill");
        pill.innerHTML = ICONS.eye + "<span>Lihat Detail &amp; Live Demo</span>";
        media.appendChild(pill);
      }
    });

    // 2. Mount / refresh sleek Interactive Filter & Showcase Meta Bar right above the grid
    var cats = Object.keys(catCounts).sort(function (a, b) {
      return catCounts[b] - catCounts[a] || a.localeCompare(b);
    });
    var sig = cats.map(function (c) { return c + ":" + catCounts[c]; }).join("|");
    var existingBar = sec.querySelector('[data-wh-injected="lp-port-bar"]');
    if (existingBar && existingBar.getAttribute("data-wh-sig") === sig) return;
    if (existingBar && existingBar.parentNode) existingBar.parentNode.removeChild(existingBar);

    var bar = document.createElement("div");
    bar.className = "wh-lp-port-bar";
    bar.setAttribute("data-wh-injected", "lp-port-bar");
    bar.setAttribute("data-wh-sig", sig);

    if (cats.length >= 2) {
      var tabsWrap = document.createElement("div");
      tabsWrap.className = "wh-lp-port-tabs";
      tabsWrap.setAttribute("role", "group");
      tabsWrap.setAttribute("aria-label", "Filter Kategori Portofolio");

      var defs = [{ key: "all", label: "Semua", count: cards.length }];
      cats.forEach(function (c) { defs.push({ key: c, label: c, count: catCounts[c] }); });
      defs.forEach(function (d) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "wh-lp-port-tab";
        b.setAttribute("data-lp-cat", d.key);
        b.setAttribute("aria-pressed", String(lpFilterState === d.key));
        var lbl = document.createElement("span");
        lbl.textContent = d.label;
        var cnt = document.createElement("span");
        cnt.className = "wh-lp-port-tab-cnt";
        cnt.textContent = String(d.count);
        b.appendChild(lbl);
        b.appendChild(cnt);
        b.addEventListener("click", function () {
          applyLandingPortfolioFilter(grid, d.key, true);
        });
        tabsWrap.appendChild(b);
      });
      bar.appendChild(tabsWrap);
    }

    var meta = document.createElement("div");
    meta.className = "wh-lp-port-meta";
    meta.innerHTML = "<i></i>";
    var ms = document.createElement("span");
    ms.textContent = cards.length + " Desain Siap Pakai • Klik kartu untuk lihat detail & demo";
    meta.appendChild(ms);
    bar.appendChild(meta);

    grid.parentNode.insertBefore(bar, grid);
    applyLandingPortfolioFilter(grid, lpFilterState, false);
  }

  // --------------------------------------------------------------------------
  // MOUNT 9: Relocated Modern Raised 3D Promo Spotlight & Live Copy Sanitizer
  // --------------------------------------------------------------------------
  function updatePromoInPlace() {
    var pCfg = SITE_CONFIG.promo || {};
    var hp = document.querySelector('[data-wh-injected="promo-hero"]');
    if (hp) {
      if (pCfg.enabled === false) { hp.style.display = "none"; }
      else {
        var hc = hp.querySelector(".wh-promo-copy");
        if (hc && pCfg.heroText) hc.textContent = pCfg.heroText;
      }
    }
    var cap = document.querySelector('[data-wh-injected="promo-capsule"]');
    if (cap) {
      if (pCfg.enabled === false) { cap.style.display = "none"; }
      else {
        var cc = cap.querySelector(".wh-promo-copy");
        if (cc && pCfg.innerText) cc.textContent = pCfg.innerText;
      }
    }
  }

  function mountPromoSpotlight() {
    if (isAdminRoute() || isPreviewRoute()) return;
    var pCfg = SITE_CONFIG.promo || {};
    if (pCfg.enabled === false) {
      updatePromoInPlace();
      return;
    }
    var pBadge = pCfg.badge || "PROMO";
    var pHeroTxt = pCfg.heroText || "Gratis Domain (.com / .my.id) + Hosting SSD";
    var pInnerTxt = pCfg.innerText || "Gratis Domain (.com / .my.id) + Hosting SSD — Siap Online";
    var pCtaLabel = pCfg.ctaLabel || "Lihat Paket";
    var rawCtaHref = String(pCfg.ctaHref || "/harga/").trim();
    var pCtaHref = /^\/[^\/\\]/.test(rawCtaHref) ? rawCtaHref : (safeHttpUrl(rawCtaHref) || "/harga/");
    var pHargaTag = pCfg.hargaTag || "Termasuk Semua Paket";

    var mainEl = document.querySelector("main");

    // 1. Homepage: Reuse pre-rendered Hero Promo Pill & Mobile Hero Domain Bar (Zero CLS!)
    if (isHomeRoute()) {
      if (mainEl) {
        var staleCaps = mainEl.querySelectorAll('[data-wh-injected="promo-capsule"]');
        for (var sc = 0; sc < staleCaps.length; sc++) {
          if (staleCaps[sc].parentNode) staleCaps[sc].parentNode.removeChild(staleCaps[sc]);
        }
      }
      var hero = document.querySelector("section#beranda");
      var h1 = hero ? hero.querySelector("h1") : null;
      if (hero && h1 && h1.parentNode) {
        var oldEyebrow = h1.previousElementSibling;
        if (oldEyebrow && !oldEyebrow.hasAttribute("data-wh-injected") && !oldEyebrow.hasAttribute("data-wh-replaced-eyebrow")) {
          oldEyebrow.setAttribute("data-wh-replaced-eyebrow", "1");
        }
        if (!hero.querySelector('[data-wh-injected="promo-hero"]')) {
          var pill = document.createElement("a");
          pill.href = pCtaHref;
          pill.className = "wh-promo-hero";
          pill.setAttribute("data-wh-injected", "promo-hero");
          var bEl = document.createElement("span");
          bEl.className = "wh-promo-badge";
          bEl.innerHTML = '<i class="wh-promo-dot" aria-hidden="true"></i>';
          bEl.appendChild(document.createTextNode(pBadge));
          var cEl = document.createElement("span");
          cEl.className = "wh-promo-copy";
          cEl.textContent = pHeroTxt;
          var ctaEl = document.createElement("span");
          ctaEl.className = "wh-promo-cta";
          ctaEl.textContent = pCtaLabel + " ";
          ctaEl.insertAdjacentHTML("beforeend", ICONS.arrowRight);
          pill.appendChild(bEl);
          pill.appendChild(cEl);
          pill.appendChild(ctaEl);
          h1.parentNode.insertBefore(pill, h1);
        }

        // Hostinger-inspired clean inline Mobile Hero Domain Search Bar (reuse pre-rendered if present)
        var mobDom = hero.querySelector('[data-wh-injected="mob-domain-hero"]');
        if (!mobDom) {
          mobDom = document.createElement("div");
          mobDom.className = "wh-mob-dom-hero";
          mobDom.setAttribute("data-wh-injected", "mob-domain-hero");
          mobDom.innerHTML =
            '<form class="wh-mob-dom-form" novalidate>' +
              '<span class="wh-mob-dom-ico" aria-hidden="true">' + ICONS.search + '</span>' +
              '<input type="text" class="wh-mob-dom-input" placeholder="Ketik domain yang Anda inginkan" aria-label="Cari ide nama domain" autocomplete="off" />' +
              '<button type="submit" class="wh-mob-dom-go" aria-label="Cek domain">' + ICONS.search + '</button>' +
            '</form>' +
            '<p class="wh-mob-dom-note"><strong>Gratis domain 1 tahun</strong> tersedia di <a href="/harga/">semua paket tahunan</a></p>';
          h1.parentNode.insertBefore(mobDom, h1);
        }
        if (mobDom.getAttribute("data-wh-bound") !== "1") {
          mobDom.setAttribute("data-wh-bound", "1");
          var mForm = mobDom.querySelector(".wh-mob-dom-form");
          var mInp = mobDom.querySelector(".wh-mob-dom-input");
          if (mForm && mInp) {
            mForm.addEventListener("submit", function (ev) {
              ev.preventDefault();
              var slug = sanitizeDomainLabel(mInp.value);
              if (slug.length >= 3) {
                window.location.href = "/harga/?domain=" + encodeURIComponent(slug) + "#wh-domain-box";
              } else {
                window.location.href = "/harga/#wh-domain-box";
              }
            });
          }
        }
      }
      return;
    }

    // 2. Inner pages (/harga/, /portofolio/, /tentang/, /kontak/): Reuse pre-rendered Promo Capsule (Zero CLS!)
    var dismissed = false;
    try { dismissed = sessionStorage.getItem("wh_promo_dismissed") === "1"; } catch (e) {}

    if (!mainEl) return;
    var routeMode = isHargaRoute() ? "harga" : "inner";
    var existingCap = mainEl.querySelector('[data-wh-injected="promo-capsule"]');
    if (dismissed) {
      if (existingCap && existingCap.parentNode) existingCap.parentNode.removeChild(existingCap);
      return;
    }
    if (existingCap) {
      if (existingCap.getAttribute("data-wh-promo-mode") === routeMode) {
        if (existingCap.getAttribute("data-wh-bound") !== "1") {
          existingCap.setAttribute("data-wh-bound", "1");
          var exClose = existingCap.querySelector(".wh-promo-close");
          if (exClose) {
            exClose.addEventListener("click", function () {
              try { sessionStorage.setItem("wh_promo_dismissed", "1"); } catch (e) {}
              if (existingCap.parentNode) existingCap.parentNode.removeChild(existingCap);
            });
          }
        }
        return;
      }
      if (existingCap.parentNode) existingCap.parentNode.removeChild(existingCap);
    }

    var wrap = document.createElement("div");
    wrap.className = "wh-promo-bar-wrap";
    wrap.setAttribute("data-wh-injected", "promo-capsule");
    wrap.setAttribute("data-wh-promo-mode", routeMode);

    var cap = document.createElement("div");
    cap.className = "wh-promo-capsule";

    var cbEl = document.createElement("span");
    cbEl.className = "wh-promo-badge";
    cbEl.innerHTML = '<i class="wh-promo-dot" aria-hidden="true"></i>';
    cbEl.appendChild(document.createTextNode(pBadge));

    var ccEl = document.createElement("span");
    ccEl.className = "wh-promo-copy";
    ccEl.textContent = pInnerTxt;

    cap.appendChild(cbEl);
    cap.appendChild(ccEl);

    if (isHargaRoute()) {
      var tagEl = document.createElement("span");
      tagEl.className = "wh-promo-tag-ok";
      tagEl.textContent = pHargaTag;
      cap.appendChild(tagEl);
    } else {
      var linkEl = document.createElement("a");
      linkEl.className = "wh-promo-cta-link";
      linkEl.href = pCtaHref;
      linkEl.textContent = pCtaLabel + " ";
      linkEl.insertAdjacentHTML("beforeend", ICONS.arrowRight);
      cap.appendChild(linkEl);
    }

    var closeEl = document.createElement("button");
    closeEl.type = "button";
    closeEl.className = "wh-promo-close";
    closeEl.setAttribute("aria-label", "Tutup promo");
    closeEl.innerHTML = ICONS.close;
    closeEl.addEventListener("click", function () {
      try { sessionStorage.setItem("wh_promo_dismissed", "1"); } catch (e) {}
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    });
    cap.appendChild(closeEl);

    wrap.appendChild(cap);
    mainEl.insertBefore(wrap, mainEl.firstChild);
  }

  function sanitizeLiveWordPressCopy() {
    if (isAdminRoute()) return;
    var roots = [document.querySelector("main"), document.querySelector("footer")].filter(Boolean);
    if (!roots.length) return;

    // Cache-proof removal of "SHOWCASE HASIL KARYA KLIEN" eyebrow on /portofolio/ (even if browser cached old JS chunk)
    if (isPortfolioRoute() && roots[0]) {
      var spans = roots[0].querySelectorAll("span, div");
      for (var s = 0; s < spans.length; s++) {
        var el = spans[s];
        if (el.children.length === 0 && /^SHOWCASE HASIL KARYA KLIEN$/i.test((el.textContent || "").trim())) {
          var box = el.closest("div.block.mb-4") || el.closest("div.inline-flex") || el;
          if (box.getAttribute("data-wh-hidden-eyebrow") !== "1") {
            box.setAttribute("data-wh-hidden-eyebrow", "1");
          }
        }
      }
    }

    for (var r = 0; r < roots.length; r++) {
      var walker = document.createTreeWalker(roots[r], NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = walker.nextNode())) {
        var v = node.nodeValue;
        if (!v) continue;
        if (/wordpress/i.test(v)) {
          var cleaned = cleanCopyNoWp(v);
          if (cleaned !== v) node.nodeValue = cleaned;
        } else if (v.indexOf("Pilih Desain Template ") !== -1) {
          node.nodeValue = v.replace(/Pilih Desain Template\s+/g, "Pilih Desain ");
        } else if (v.indexOf("Website Langsung Online") !== -1) {
          node.nodeValue = v.replace(/Website Langsung Online/g, "Langsung Online");
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // Bootstrap & SPA Route-Change Observer (Zero Self-Mutation Loop, Zero Dropped Swaps!)
  // --------------------------------------------------------------------------
  var syncTimer = null;
  var routeSyncTimers = [];
  var isSyncing = false;
  var pendingExternalMutation = false;

  function ensureThemeAttribute() {
    var desired = getPreferredTheme();
    if (document.documentElement.getAttribute("data-theme") !== desired) {
      applyTheme(desired, false, false);
    }
  }

  var COBALT_FAVICON_DATA =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#38BDF8"/>' +
          '<stop offset="50%" stop-color="#2563EB"/>' +
          '<stop offset="100%" stop-color="#1D4ED8"/>' +
        '</linearGradient></defs>' +
        '<rect x="2" y="2" width="60" height="60" rx="16" fill="url(#g)"/>' +
        '<path d="M13 18h8.5l6.5 24 4-13.5 4 13.5 6.5-24H51L42 48h-7l-3-10-3 10h-7z" fill="#FFFFFF"/>' +
      '</svg>'
    );

  function syncCobaltFavicon() {
    if (isAdminRoute()) return;
    var head = document.head;
    if (!head) return;
    // On static fast pages that already ship favicon-cobalt.svg in <head>, skip DOM mutations to avoid style recalc!
    if (isStaticFastPage() && head.querySelector('link[rel="icon"][href*="favicon-cobalt"]')) return;
    var links = head.querySelectorAll('link[rel="icon"]:not([data-wh-injected="favicon"]), link[rel="shortcut icon"]:not([data-wh-injected="favicon"])');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (href.indexOf("favicon-cobalt") === -1 && href.indexOf("data:image/") !== 0) {
        links[i].setAttribute("href", COBALT_FAVICON_DATA);
        links[i].setAttribute("type", "image/svg+xml");
      }
    }
    var pinned = head.querySelector('link[data-wh-injected="favicon"]');
    if (!pinned) {
      pinned = document.createElement("link");
      pinned.setAttribute("rel", "icon");
      pinned.setAttribute("type", "image/svg+xml");
      pinned.setAttribute("href", COBALT_FAVICON_DATA);
      pinned.setAttribute("data-wh-injected", "favicon");
      head.appendChild(pinned);
    } else if (head.lastElementChild !== pinned) {
      head.appendChild(pinned);
    }
  }

  function mountSkipLinkAndMobileDock() {
    if (isAdminRoute() || isPreviewRoute()) {
      var existDock = document.querySelector('[data-wh-injected="mobile-dock"]');
      if (existDock) existDock.style.display = "none";
      return;
    }

    // 1. WCAG 2.4.1 Skip to Main Content link (reuse pre-rendered if present -> Zero body mutation!)
    var skip = document.querySelector('[data-wh-injected="skip-link"]');
    if (!skip) {
      skip = document.createElement("a");
      skip.href = "#wh-main-content";
      skip.className = "wh-skip-link";
      skip.setAttribute("data-wh-injected", "skip-link");
      skip.textContent = "Loncat ke konten utama";
      document.body.insertBefore(skip, document.body.firstChild);
    }
    if (skip.getAttribute("data-wh-bound") !== "1") {
      skip.setAttribute("data-wh-bound", "1");
      skip.addEventListener("click", function (ev) {
        var m = document.querySelector("main");
        if (m) {
          ev.preventDefault();
          if (!m.hasAttribute("tabindex")) m.setAttribute("tabindex", "-1");
          m.focus({ preventScroll: false });
          m.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        }
      });
    }

    // 2. Customer-friendly Mobile Bottom Quick Navigation Dock (<= 767px) — hydrate pre-rendered dock if present!
    var dock = document.querySelector('[data-wh-injected="mobile-dock"]');
    if (!dock) {
      dock = document.createElement("nav");
      dock.className = "wh-mobile-dock";
      dock.setAttribute("aria-label", "Navigasi cepat mobile");
      dock.setAttribute("data-wh-injected", "mobile-dock");

      var items = [
        { key: "home", label: "Beranda", href: "/", icon: ICONS.home },
        { key: "harga", label: "Harga", href: "/harga/", icon: ICONS.tag },
        { key: "portofolio", label: "Portofolio", href: "/portofolio/", icon: ICONS.layers },
        { key: "search", label: "Cari", action: openQuickSearchModal, icon: ICONS.search },
        {
          key: "wa",
          label: "Chat WA",
          href: "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent("Halo WebHoster.co.id, saya ingin konsultasi paket pembuatan website siap pakai."),
          external: true,
          cls: "wh-dock-wa",
          icon: ICONS.wa
        }
      ];

      items.forEach(function (it) {
        var el = document.createElement(it.href ? "a" : "button");
        el.className = "wh-dock-item" + (it.cls ? " " + it.cls : "");
        el.setAttribute("data-dock-key", it.key);
        if (it.href) {
          el.href = it.href;
          if (it.external) {
            el.target = "_blank";
            el.rel = "noopener noreferrer";
          }
        } else {
          el.type = "button";
          el.addEventListener("click", it.action);
        }
        el.innerHTML = it.icon + "<span>" + it.label + "</span>";
        dock.appendChild(el);
      });

      document.body.appendChild(dock);
    } else {
      if (dock.style.display === "none") dock.style.display = "";
      if (dock.getAttribute("data-wh-bound") !== "1") {
        dock.setAttribute("data-wh-bound", "1");
        var searchDockBtn = dock.querySelector('[data-dock-key="search"]');
        if (searchDockBtn) searchDockBtn.addEventListener("click", openQuickSearchModal);
      }
      if (dock.getAttribute("data-wh-ssr") === "1") return;
    }

    var activeKey = isHomeRoute() ? "home" : (isHargaRoute() ? "harga" : (isPortfolioRoute() ? "portofolio" : ""));
    var btns = dock.querySelectorAll(".wh-dock-item");
    for (var i = 0; i < btns.length; i++) {
      var isAct = btns[i].getAttribute("data-dock-key") === activeKey;
      btns[i].classList.toggle("wh-dock-active", isAct);
      if (btns[i].tagName === "A") {
        if (isAct) btns[i].setAttribute("aria-current", "page");
        else btns[i].removeAttribute("aria-current");
      }
    }
  }

  function isStaticFastPage() {
    return document.documentElement.hasAttribute("data-wh-static");
  }

  function yieldToMain(fn) {
    setTimeout(fn, 0);
  }

  function runIdle(fn, timeoutMs) {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(function () { fn(); }, { timeout: timeoutMs || 1800 });
    } else {
      setTimeout(fn, 350);
    }
  }

  // --------------------------------------------------------------------------
  // ZERO-REACT NATIVE HANDLERS FOR STATIC FAST MARKETING PAGES (Perf 100!)
  // Handles Hamburger Drawer, WA CTAs, /harga/ Order & Legal, /kontak/ Form, / #portofolio
  // --------------------------------------------------------------------------
  var mobDrawerEl = null;
  var legalOverlayEl = null;

  function openMobileDrawer() {
    if (!mobDrawerEl) {
      mobDrawerEl = document.createElement("div");
      mobDrawerEl.className = "wh-mob-drawer";
      mobDrawerEl.setAttribute("role", "dialog");
      mobDrawerEl.setAttribute("aria-modal", "true");
      mobDrawerEl.setAttribute("aria-label", "Menu Navigasi");
      mobDrawerEl.setAttribute("data-wh-injected", "mob-drawer");

      var curPath = window.location.pathname;
      var navItems = [
        { label: "Beranda", href: "/" },
        { label: "Paket Harga", href: "/harga/" },
        { label: "Portofolio", href: "/portofolio/" },
        { label: "Tentang Kami", href: "/tentang/" },
        { label: "Kontak", href: "/kontak/" }
      ];

      var panel = document.createElement("div");
      panel.className = "wh-mob-drawer-panel";
      panel.innerHTML =
        '<div class="wh-mob-drawer-head">' +
          '<div class="wh-mob-drawer-brand">WebHoster<span>.co.id</span></div>' +
          '<button type="button" class="wh-close-btn" aria-label="Tutup menu">' + ICONS.close + '</button>' +
        '</div>';

      navItems.forEach(function (ni) {
        var a = document.createElement("a");
        a.href = ni.href;
        var active = (ni.href === "/" ? (curPath === "/" || curPath === "/index.html") : curPath.indexOf(ni.href.replace(/\/$/, "")) === 0);
        a.className = "wh-mob-drawer-link" + (active ? " wh-active" : "");
        a.innerHTML = "<span>" + ni.label + "</span>" + ICONS.chevronRight;
        panel.appendChild(a);
      });

      var favRow = document.createElement("button");
      favRow.type = "button";
      favRow.className = "wh-mob-drawer-link";
      favRow.innerHTML = '<span>Desain Favorit Saya</span>' + ICONS.heart;
      favRow.addEventListener("click", function () {
        closeMobileDrawer();
        openFavDrawer();
      });
      panel.appendChild(favRow);

      var wizRow = document.createElement("button");
      wizRow.type = "button";
      wizRow.className = "wh-mob-drawer-link";
      wizRow.innerHTML = '<span>Bantu Pilih Paket (Quiz)</span>' + ICONS.sparkles;
      wizRow.addEventListener("click", function () {
        closeMobileDrawer();
        openWizardModal();
      });
      panel.appendChild(wizRow);

      var waCta = document.createElement("a");
      waCta.href = "https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent("Halo WebHoster.co.id, saya ingin konsultasi pembuatan website siap pakai.");
      waCta.target = "_blank";
      waCta.rel = "noopener noreferrer";
      waCta.className = "wh-mob-drawer-cta";
      waCta.innerHTML = ICONS.wa + "<span>Konsultasi via WhatsApp</span>";
      panel.appendChild(waCta);

      mobDrawerEl.appendChild(panel);
      mobDrawerEl.addEventListener("click", function (ev) {
        if (ev.target === mobDrawerEl) closeMobileDrawer();
      });
      panel.querySelector(".wh-close-btn").addEventListener("click", closeMobileDrawer);
      document.body.appendChild(mobDrawerEl);
    }
    mobDrawerEl.classList.add("wh-open");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    if (mobDrawerEl) mobDrawerEl.classList.remove("wh-open");
    document.body.style.overflow = "";
  }

  function openLegalModal(title, bodyText) {
    if (!legalOverlayEl) {
      legalOverlayEl = document.createElement("div");
      legalOverlayEl.className = "wh-overlay";
      legalOverlayEl.setAttribute("role", "dialog");
      legalOverlayEl.setAttribute("aria-modal", "true");
      legalOverlayEl.setAttribute("data-wh-injected", "legal-modal");
      var m = document.createElement("div");
      m.className = "wh-modal wh-modal-sm";
      m.innerHTML =
        '<div class="wh-modal-head">' +
          '<div><h2 class="wh-modal-title" id="wh-legal-title">Informasi Layanan</h2><p class="wh-modal-sub">WebHoster.co.id — Transparan &amp; Tanpa Biaya Tersembunyi</p></div>' +
          '<button type="button" class="wh-close-btn" aria-label="Tutup">' + ICONS.close + '</button>' +
        '</div>' +
        '<div class="wh-modal-body" id="wh-legal-body" style="font-size:13.5px;line-height:1.65;color:var(--wh-ink-secondary)"></div>';
      legalOverlayEl.appendChild(m);
      legalOverlayEl.addEventListener("click", function (ev) {
        if (ev.target === legalOverlayEl) closeAllOverlays();
      });
      m.querySelector(".wh-close-btn").addEventListener("click", closeAllOverlays);
      document.body.appendChild(legalOverlayEl);
    }
    var t = document.getElementById("wh-legal-title");
    var b = document.getElementById("wh-legal-body");
    if (t) t.textContent = title;
    if (b) b.textContent = bodyText;
    legalOverlayEl.classList.add("wh-open");
    document.body.style.overflow = "hidden";
  }

  var homePortRenderGen = 0;

  function renderStaticHomePortfolioCards() {
    if (!isHomeRoute()) return;
    var sec = document.querySelector("section#portofolio");
    if (!sec) return;
    var items = readLocalCatalogItems();
    if (!items.length) return;
    var grid = sec.querySelector(".grid");
    if (!grid) {
      var container = sec.querySelector(".max-w-7xl") || sec.firstElementChild;
      if (!container) return;
      var emptyBox = container.querySelector("div.text-center.rounded-3xl");
      grid = document.createElement("div");
      grid.className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";
      if (emptyBox && emptyBox.parentNode) {
        emptyBox.parentNode.replaceChild(grid, emptyBox);
      } else {
        container.appendChild(grid);
      }
    }
    var sig = catalogSig(items);
    if (grid.getAttribute("data-wh-static-sig") === sig && grid.children.length === items.length) {
      mountLandingPortfolioWow();
      return;
    }

    var myGen = ++homePortRenderGen;
    var reuseFirst6 = (grid.getAttribute("data-wh-static-sig") === "ssr6" && grid.children.length === 6);
    if (!reuseFirst6) grid.innerHTML = "";
    grid.setAttribute("data-wh-static-sig", sig);
    var cIdx = reuseFirst6 ? 6 : 0;
    function appendBatch() {
      if (myGen !== homePortRenderGen) return;
      var frag = document.createDocumentFragment();
      for (var n = 0; n < 4 && cIdx < items.length; n++, cIdx++) {
        var it = items[cIdx];
        var a = document.createElement("a");
        a.href = "/portofolio/?item=" + encodeURIComponent(it.name);
        a.className = "group relative flex flex-col rounded-3xl overflow-hidden border border-[#1B2433] bg-[#0F141C] transition-all duration-300" + (cIdx >= 6 ? " wh-lp-collapsed" : "");

        var media = document.createElement("div");
        media.className = "relative aspect-[16/10] w-full overflow-hidden bg-[#121824]";
        if (it.imageUrl) {
          var img = document.createElement("img");
          img.src = it.imageUrl;
          img.alt = it.name;
          img.width = 640;
          img.height = 400;
          img.loading = "lazy";
          img.decoding = "async";
          img.setAttribute("fetchpriority", "low");
          img.className = "w-full h-full object-cover object-top";
          img.addEventListener("error", function (mRef, iRef) {
            return function () {
              iRef.classList.add("wh-img-broken");
              mRef.classList.add("wh-img-fallback");
            };
          }(media, img));
          media.appendChild(img);
        } else {
          media.classList.add("wh-img-fallback");
        }

        var bCat = document.createElement("span");
        bCat.className = "absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-[11px] font-bold bg-[#090C10]/85 text-[#00E599] border border-[#00E599]/30";
        bCat.textContent = it.category;
        media.appendChild(bCat);

        if (it.badge) {
          var bTag = document.createElement("span");
          bTag.className = "absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#00E599] text-[#090C10]";
          bTag.textContent = it.badge;
          media.appendChild(bTag);
        }

        var body = document.createElement("div");
        body.className = "p-5 flex-1 flex flex-col";
        var h3 = document.createElement("h3");
        h3.className = "text-lg font-extrabold text-white mb-2";
        h3.textContent = it.name;
        var p = document.createElement("p");
        p.className = "text-sm text-slate-400 line-clamp-2 mb-4 flex-1";
        p.textContent = it.description;
        var foot = document.createElement("div");
        foot.className = "pt-3 border-t border-[#1B2433] flex items-center justify-between text-xs font-bold text-[#00E599]";
        foot.innerHTML = '<span>Lihat Detail Desain</span><span aria-hidden="true">↗</span>';

        body.appendChild(h3);
        body.appendChild(p);
        body.appendChild(foot);
        a.appendChild(media);
        a.appendChild(body);
        frag.appendChild(a);
      }
      grid.appendChild(frag);
      if (cIdx < items.length) {
        setTimeout(appendBatch, 16);
      } else {
        mountLandingPortfolioWow();
      }
    }
    setTimeout(appendBatch, 0);
  }

  var staticHandlersBound = false;
  function bindStaticPageNativeHandlers() {
    if (!isStaticFastPage() || staticHandlersBound) return;
    staticHandlersBound = true;

    // 1. Mobile Hamburger Toggle (strictly direct child button, NEVER .wh-theme-btn inside .wh-nav-tools!)
    var mobSlot = document.querySelector("header div.md\\:hidden");
    if (mobSlot) {
      var hamBtn = mobSlot.querySelector(":scope > button:last-of-type");
      if (hamBtn) {
        hamBtn.setAttribute("aria-label", "Buka menu navigasi");
        hamBtn.addEventListener("click", function (ev) {
          ev.preventDefault();
          openMobileDrawer();
        });
      }
    }

    // 2. Delegated Native WA CTA buttons (ZERO startup DOM button query loop!)
    document.addEventListener("click", function (ev) {
      var bt = ev.target && ev.target.closest ? ev.target.closest("header button, main button") : null;
      if (!bt || bt.closest("[data-wh-injected]")) return;
      var label = (bt.textContent || "").trim();
      if (/^(Konsultasi|Hubungi Tim Kami Sekarang|Chat WhatsApp Sekarang)$/i.test(label)) {
        ev.preventDefault();
        var msg = "Halo WebHoster.co.id, saya ingin konsultasi mengenai pembuatan website + domain & hosting SSD.";
        window.open("https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
      } else if (label.indexOf("Langsung Lompat ke Paket Harga") !== -1) {
        ev.preventDefault();
        var target = document.getElementById("paket-harga");
        if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    });

    // 3. Homepage deferred background Supabase merge (initial 10 cards already rendered by runSync)
    if (isHomeRoute()) {
      scheduleBackgroundSupabaseSync(function () {
        renderStaticHomePortfolioCards();
      });
    }

    // 4. /harga/ Selected Template Banner, Legal Terms Modal, and Order WA Buttons
    if (isHargaRoute()) {
      var secHarga = document.getElementById("paket-harga");
      var chosenTpl = new URLSearchParams(window.location.search).get("template") || "";
      if (secHarga && chosenTpl && !secHarga.querySelector('[data-wh-injected="tpl-chosen"]')) {
        var bnr = document.createElement("div");
        bnr.className = "wh-tpl-chosen";
        bnr.setAttribute("data-wh-injected", "tpl-chosen");
        var leftSpan = document.createElement("span");
        leftSpan.innerHTML = 'Desain Terpilih: <strong></strong>';
        leftSpan.querySelector("strong").textContent = chosenTpl;
        var chg = document.createElement("a");
        chg.href = "/portofolio/";
        chg.textContent = "Ganti Desain ↑";
        bnr.appendChild(leftSpan);
        bnr.appendChild(chg);
        var pBar = secHarga.querySelector(".wh-pricing-bar") || secHarga.querySelector(".grid");
        if (pBar && pBar.parentNode) pBar.parentNode.insertBefore(bnr, pBar);
      }

      if (secHarga) {
        var legalTexts = {
          "Ketentuan Layanan": "Seluruh paket WebHoster.co.id mencakup instalasi desain pilihan, registrasi domain resmi (.my.id / .com), web hosting SSD, dan sertifikat SSL aktif. Klien menerima 100% hak akses penuh setelah pelunasan aktivasi.",
          "Perjanjian Layanan": "WebHoster.co.id menjamin uptime server 99.9% dengan backup berkala serta pendampingan teknis melalui WhatsApp pada jam operasional. Perpanjangan domain & hosting bersifat transparan tanpa biaya tersembunyi.",
          "Kebijakan Privasi": "Data bisnis, logo, nomor WhatsApp, dan informasi formulir Anda hanya digunakan untuk proses pembuatan website, registrasi domain atas nama klien, dan dukungan teknis resmi WebHoster.co.id."
        };
        secHarga.querySelectorAll("button").forEach(function (btn) {
          if (btn.closest("[data-wh-injected]")) return;
          var txt = (btn.textContent || "").trim();
          if (legalTexts[txt]) {
            btn.addEventListener("click", function (ev) {
              ev.preventDefault();
              openLegalModal(txt, legalTexts[txt]);
            });
          } else if (/^Order Sekarang$/i.test(txt)) {
            btn.addEventListener("click", function (ev) {
              ev.preventDefault();
              var card = btn.closest("div.rounded-3xl") || btn.closest("div.flex.flex-col");
              var cb = card ? card.querySelector('input[type="checkbox"]') : null;
              if (cb && !cb.checked) {
                cb.checked = true;
              }
              var h3 = card ? card.querySelector("h3") : null;
              var planName = h3 ? h3.textContent.trim() : "Pro";
              var yrs = currentYears || 1;
              var msg = "Halo WebHoster.co.id, saya ingin memesan Paket " + planName + " (" + yrs + " Tahun)";
              if (chosenTpl) msg += " dengan desain pilihan: " + chosenTpl;
              msg += ". Mohon panduan aktivasi selanjutnya.";
              window.open("https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
            });
          }
        });
      }
    }

    // 5. /kontak/ Native Consultation Form -> WhatsApp + Intersection-Deferred Map Iframe
    if (isKontakRoute()) {
      var deferredMap = document.querySelector("iframe[data-src]");
      if (deferredMap && typeof IntersectionObserver === "function") {
        var mapObs = new IntersectionObserver(function (entries) {
          if (entries[0] && entries[0].isIntersecting) {
            deferredMap.setAttribute("src", deferredMap.getAttribute("data-src"));
            deferredMap.removeAttribute("data-src");
            mapObs.disconnect();
          }
        }, { rootMargin: "120px" });
        mapObs.observe(deferredMap);
      }
      var form = document.querySelector("main form");
      if (form) {
        form.addEventListener("submit", function (ev) {
          ev.preventDefault();
          var inputs = form.querySelectorAll("input, select, textarea");
          var vals = [];
          for (var k = 0; k < inputs.length; k++) vals.push((inputs[k].value || "").trim());
          var nama = vals[0] || "";
          var wa = vals[1] || "";
          if (!nama || !wa) {
            showToast("Mohon isi Nama Lengkap dan Nomor WhatsApp aktif.");
            if (!nama && inputs[0]) inputs[0].focus();
            else if (inputs[1]) inputs[1].focus();
            return;
          }
          var lines = [
            "Halo WebHoster.co.id, saya ingin konsultasi proyek website:",
            "Nama: " + nama,
            "WhatsApp: " + wa
          ];
          if (vals[2]) lines.push("Bisnis/Domain: " + vals[2]);
          if (vals[3]) lines.push("Layanan: " + vals[3]);
          if (vals[4]) lines.push("Estimasi Paket: " + vals[4]);
          if (vals[5]) lines.push("Catatan: " + vals[5]);
          window.open("https://wa.me/" + WA_PHONE + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener,noreferrer");
        });
      }
    }
  }

  function runSync() {
    if (isSyncing) {
      pendingExternalMutation = true;
      return;
    }
    isSyncing = true;
    pendingExternalMutation = false;

    // Route-scoped time-sliced pipeline: yields between lightweight steps so NO task exceeds 40ms (TBT = 0!)
    var steps = [
      function () {
        ensureThemeAttribute();
        syncCobaltFavicon();
        var curRoute = document.documentElement.getAttribute("data-wh-route") || "";
        if (isHargaRoute()) {
          if (curRoute !== "harga") document.documentElement.setAttribute("data-wh-route", "harga");
        } else if (curRoute === "harga") {
          document.documentElement.removeAttribute("data-wh-route");
        }
      },
      function () {
        mountSkipLinkAndMobileDock();
        mountNavbarTools();
      },
      function () {
        mountPromoSpotlight();
        mountFloatingBar();
      }
    ];

    if (isHargaRoute()) {
      steps.push(function () { mountPricingTools(); });
    } else if (isPortfolioRoute()) {
      steps.push(function () { mountPortfolioHub(); });
    } else if (isHomeRoute()) {
      steps.push(function () {
        if (isStaticFastPage()) renderStaticHomePortfolioCards();
        else mountLandingPortfolioWow();
      });
    }

    steps.push(function () {
      bindStaticPageNativeHandlers();
      if (isHomeRoute()) syncPricingAndPortfolioLinks();
      if (!isPortfolioRoute() && !isHargaRoute() && !isStaticFastPage()) mountTemplateHearts();
    });

    var idx = 0;
    function nextStep() {
      try {
        if (idx < steps.length) {
          steps[idx++]();
          setTimeout(nextStep, 12);
          return;
        }
        runIdle(function () {
          if (!isStaticFastPage()) sanitizeLiveWordPressCopy();
          mountMotionChoreography();
          revealVisibleFallbacks();
        }, 2200);
      } finally {
        if (idx >= steps.length) {
          isSyncing = false;
          if (!window.__WH_READY_DONE__) {
            window.__WH_READY_DONE__ = true;
            if (typeof window.__WH_FLUSH_BOOT__ === "function") {
              setTimeout(window.__WH_FLUSH_BOOT__, 0);
            }
          }
          if (pendingExternalMutation) {
            pendingExternalMutation = false;
            scheduleSync(80);
          }
        }
      }
    }
    yieldToMain(nextStep);
  }

  function scheduleSync(delayMs) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(runSync, typeof delayMs === "number" ? delayMs : 90);
  }

  function scheduleRouteSync() {
    // Next.js App Router streams & hydrates new routes asynchronously AFTER pushState;
    // run multi-checkpoint idempotent sync passes so enhancements NEVER miss a route swap.
    for (var i = 0; i < routeSyncTimers.length; i++) clearTimeout(routeSyncTimers[i]);
    routeSyncTimers = [
      setTimeout(runSync, 40),
      setTimeout(runSync, 180),
      setTimeout(runSync, 460),
      setTimeout(runSync, 900)
    ];
  }

  function isWhOwnedNode(node) {
    if (!node || node.nodeType !== 1) return false;
    return !!(
      node.hasAttribute("data-wh-injected") ||
      (node.closest && node.closest(
        "[data-wh-injected], .wh-overlay, .wh-fab-stack, .wh-mobile-dock, .wh-skip-link, .wh-toast, .wh-progress-bar, .wh-nav-tools, .wh-pricing-bar, .wh-sim-box, .wh-fav-btn, .wh-fav-inline, .wh-port-root, .wh-lp-port-bar, .wh-lp-port-more, .wh-lp-hover-pill, .wh-promo-hero, .wh-promo-bar-wrap, .wh-domain-box, .wh-wiz-dialog, .wh-cmd-dialog"
      ))
    );
  }

  function init() {
    applyTheme(getPreferredTheme(), false, false);
    if (!isStaticFastPage()) loadSiteConfigOnce();
    runSync();
    runIdle(function () {
      if (isStaticFastPage()) loadSiteConfigOnce();
      bindGlobalSpotlight();
      bindLandingPortfolioTilt();
      bindGlobalRoutingInterceptor();
    }, 2400);

    // On pure static fast pages (Zero-React), skip heavy MutationObserver & SPA history hooks completely!
    if (!isStaticFastPage()) {
      var mo = new MutationObserver(function (mutations) {
        var relevant = false;
        for (var i = 0; i < mutations.length; i++) {
          var m = mutations[i];
          if (isWhOwnedNode(m.target)) continue;
          var hasExternal = false;
          for (var j = 0; j < m.addedNodes.length; j++) {
            if (!isWhOwnedNode(m.addedNodes[j])) { hasExternal = true; break; }
          }
          if (!hasExternal) {
            for (var k = 0; k < m.removedNodes.length; k++) {
              if (!isWhOwnedNode(m.removedNodes[k])) { hasExternal = true; break; }
            }
          }
          if (hasExternal) {
            relevant = true;
            break;
          }
        }
        if (!relevant) return;
        if (isSyncing) {
          pendingExternalMutation = true;
        } else {
          scheduleSync(70);
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });

      ["pushState", "replaceState"].forEach(function (fn) {
        var orig = history[fn];
        history[fn] = function () {
          var ret = orig.apply(this, arguments);
          scheduleRouteSync();
          return ret;
        };
      });
      window.addEventListener("popstate", scheduleRouteSync);
    }

    window.addEventListener("pageshow", function (ev) {
      ensureThemeAttribute();
      if (ev.persisted && !isStaticFastPage()) scheduleRouteSync();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible") {
        ensureThemeAttribute();
        syncFavoriteUI();
      }
    });
    window.addEventListener("wh:templates_updated", function () {
      if (isPortfolioRoute()) {
        portState.items = readLocalCatalogItems();
        renderPortfolioHubContent();
      } else if (isHomeRoute() && isStaticFastPage()) {
        renderStaticHomePortfolioCards();
      }
    });
    window.addEventListener("storage", function (e) {
      if (e.key === THEME_KEY && (e.newValue === "light" || e.newValue === "dark")) {
        applyTheme(e.newValue, false, false);
      }
      if (e.key === FAV_KEY) syncFavoriteUI();
      if (e.key === "wh_templates_catalog" && isPortfolioRoute()) {
        portState.items = readLocalCatalogItems();
        renderPortfolioHubContent();
      }
    });
  }

  function waitForReactHydrationAndStart() {
    if (isStaticFastPage()) {
      setTimeout(init, 0);
      return;
    }
    var started = false;
    var startTime = Date.now();
    function hasFiber(el) {
      if (!el) return false;
      var keys = Object.keys(el);
      for (var i = 0; i < keys.length; i++) {
        if (keys[i].indexOf("__react") === 0) return true;
      }
      return false;
    }
    function check() {
      if (started) return;
      var hdr = document.querySelector("header");
      var mainEl = document.querySelector("main");
      var ftr = document.querySelector("footer");
      var hydrated = (hdr ? hasFiber(hdr) : true) && (mainEl ? hasFiber(mainEl) : true) && (ftr ? hasFiber(ftr) : true) && (hdr || mainEl);
      if (hydrated || Date.now() - startTime > 1600) {
        started = true;
        setTimeout(init, 140);
      } else {
        setTimeout(check, 50);
      }
    }
    check();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", waitForReactHydrationAndStart, { once: true });
  } else {
    waitForReactHydrationAndStart();
  }
})();
