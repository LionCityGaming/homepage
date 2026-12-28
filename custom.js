/* ============================================================================
   Homepage custom.js: helpers for the Hub glass theme (custom.css).
   One debounced MutationObserver re-runs every tagger whenever the page changes,
   because Homepage renders on the client and swaps the visible groups per tab.
   ============================================================================ */
(function () {
  "use strict";

  const root = document.documentElement;
  const PHONE = window.matchMedia("(pointer: coarse), (max-width: 1024px)");  // same query as the phone CSS

  const setData = (el, key, value) => { if (el.dataset[key] !== value) el.dataset[key] = value; };

  /* ---------- tabs: phones always show the Mobile tab; <html data-tab> names the open tab ---------- */
  function activeTab() {
    const b = document.querySelector('#myTab [role="tab"][aria-selected="true"]');
    return b ? b.id.replace(/-tab$/, "").toLowerCase() : "";
  }

  function tabs() {
    if (PHONE.matches && activeTab() !== "mobile") document.getElementById("Mobile-tab")?.click();
    // an address with ?something and no #tab (the ?mood= and ?dock= previews) opens with no tab selected and an
    // empty page; open the first tab then (15/10/2026)
    else if (!PHONE.matches && !activeTab()) document.querySelector('#myTab [role="tab"]')?.click();
    // the Bookmarks tab is hidden since its links moved into the Dock's Stacks (15/10/2026): an old #bookmarks
    // address goes to Home (add ?dock=0 to see the old tab again)
    else if (!PHONE.matches && activeTab() === "bookmarks" && PARAMS.get("dock") !== "0") document.getElementById("Home-tab")?.click();
    setData(root, "tab", activeTab());
  }

  /* ---------- section accent colours (header dot, hover glow, bookmark chips) ---------- */
  const ACCENTS = [
    ["infrastructure", "100, 210, 255"], ["networking", "48, 209, 88"], ["acquisition", "255, 159, 10"],
    ["media tools", "255, 55, 95"], ["productivity", "191, 90, 242"], ["utilities", "94, 92, 230"],
    ["3d printing", "255, 159, 10"],
    ["homelab help", "94, 92, 230"], ["homelab", "100, 210, 255"],  // "homelab help" first, so it gets its own colour
    ["reference", "255, 214, 10"], ["shopping", "48, 209, 88"], ["social", "255, 55, 95"],  // Social & Media took over Entertainment's pink (blue sat beside Homelab's two blues)
    ["tools", "172, 142, 104"], ["work", "191, 90, 242"], ["servers", "10, 132, 255"],
    ["apps", "48, 209, 88"],
  ];

  function sectionAccents() {
    document.querySelectorAll(".services-group, .bookmark-group").forEach((g) => {
      if (g.dataset.acc) return;
      const name = g.querySelector(".service-group-name, .bookmark-group-name");
      if (!name) return;
      const text = name.textContent.toLowerCase();
      const hit = ACCENTS.find(([key]) => text.includes(key));
      if (hit) {
        g.style.setProperty("--acc-rgb", hit[1]);
        g.style.setProperty("--acc", `rgb(${hit[1]})`);
      }
      g.dataset.acc = hit ? hit[0] : "default";
    });
  }

  /* ---------- Bookmarks: sections in a peak, the most links in the middle stepping down to the fewest at
     both ends (3 4 6 7 7 6 6 4; the page is centred, so its empty space falls away at the corners):
     sorted fewest first (ties keep settings.yaml order), then dealt out alternately to the left and right
     ends, so the biggest land in the middle ---------- */
  function sortBookmarks() {
    const on = root.dataset.tab === "bookmarks";
    const groups = [...document.querySelectorAll(".services-group")];
    const ranked = (on ? groups.filter((g) => g.offsetParent !== null) : [])
      .map((g, i) => ({ g, n: g.querySelectorAll("li.service").length, i }))
      .sort((a, b) => a.n - b.n || a.i - b.i);
    const pos = new Map();
    ranked.forEach((r, k) => pos.set(r.g, k % 2 === 0 ? k / 2 : ranked.length - 1 - (k - 1) / 2));
    groups.forEach((g) => {
      const order = pos.has(g) ? String(pos.get(g)) : "";
      if (g.style.order !== order) g.style.order = order;
    });
  }

  /* ---------- top bar: disk colours and icons, Hub clock, weather mood ---------- */
  const DISKS = [["docker vm", "docker", "10, 132, 255"], ["nas storage", "nas", "48, 209, 88"], ["usb backup", "usb", "255, 159, 10"]];

  function disks() {
    // the whole widget (bar + label); Homepage gives the resources widget no class of its own
    document.querySelectorAll(".widget-container").forEach((w) => {
      const text = w.textContent.toLowerCase();
      const disk = DISKS.find(([label]) => text.includes(label));
      if (!disk) return;
      const pct = parseFloat(w.querySelector(".resource-usage > div")?.style.width);
      const rgb = pct > 90 ? "255, 69, 58" : pct > 75 ? "255, 159, 10" : disk[2];  // red above 90 %, amber above 75 %
      if (w.style.getPropertyValue("--bar-rgb") !== rgb) w.style.setProperty("--bar-rgb", rgb);
      setData(w, "disk", disk[1]);
      // the name line is hidden (custom.css, 17/10/2026: the icons say which drive it is); it stays as the hover tooltip
      const name = w.querySelector(":scope > div:last-child")?.textContent.trim();
      if (name && w.title !== name) w.title = name;
    });
  }

  // Plex card with nothing playing: Homepage's placeholder second row shows a lone "-"; custom.css hides it (16/12/2026)
  function plexDash() {
    document.querySelectorAll('li.service[data-name="Plex Media Server"] .service-card span').forEach((s) => {
      if (s.textContent.trim() === "-") setData(s, "emptyDash", "1");
      else if (s.dataset.emptyDash) delete s.dataset.emptyDash;
    });
  }

  function clock() {
    // two datetime widgets: the one showing a time is the big clock, the other the date capsule
    document.querySelectorAll(".information-widget-datetime").forEach((d) => {
      setData(d, "clock", d.textContent.includes(":") ? "time" : "date");
    });
  }

  function weather() {
    let w = document.querySelector(".information-widget-openweathermap, .information-widget-openmeteo");
    if (!w) {  // fallback in case Homepage drops the widget class (it does for the resources widget)
      w = [...document.querySelectorAll("#information-widgets .widget-container")].find((c) => c.textContent.includes("°"));
    }
    if (w && !w.classList.contains("hp-weather")) w.classList.add("hp-weather");
    const t = w ? w.textContent.toLowerCase() : "";
    let mood = "clear";
    if (/thunder/.test(t)) mood = "storm";
    else if (/rain|drizzle|shower/.test(t)) mood = "rain";
    else if (/overcast|fog|mist|haze|smoke/.test(t) || (/cloud/.test(t) && !/partly|mainly|few/.test(t))) mood = "cloudy";
    else if (/cloud/.test(t)) mood = "partly";
    setData(root, "weather", preview()[0] || haMood || mood);  // a preview, then Home Assistant's reading, then the widget's text
    topBarWeather(w);
    fxLayer();
  }

  /* weather mood from Home Assistant's weather.openweathermap, the same reading the Nest Hubs use (15/10/2026).
     Homepage's own OpenWeatherMap widget asks a different OWM service and caches it, so it can disagree (it said
     "scattered clouds" while HA said rainy). The HA state arrives through the Home Assistant tile's third widget,
     which custom.css hides; if that fails, weather() falls back to the widget's text */
  const HA_MOOD = {
    sunny: "clear", "clear-night": "clear", windy: "clear", "windy-variant": "partly", partlycloudy: "partly",
    cloudy: "cloudy", fog: "cloudy", exceptional: "cloudy", rainy: "rain", pouring: "rain", "snowy-rainy": "rain",
    snowy: "rain", hail: "rain", lightning: "storm", "lightning-rainy": "storm",
  };
  let haMood = null, haCond = null, haTemp = null;
  function haWeatherPoll() {
    fetch("/api/services/proxy?group=Infrastructure&service=Home%20Assistant&index=2", { cache: "no-store" })
      .then((r) => r.json()).then((d) => {
        const rows = Array.isArray(d) ? d : [];
        const cond = String((rows.find((x) => x.label === "Weather") || {}).value || "").trim().toLowerCase();
        const temp = parseFloat((rows.find((x) => x.label === "Temperature") || {}).value);
        haCond = HA_MOOD[cond] ? cond : null;
        haMood = haCond ? HA_MOOD[haCond] : null;
        haTemp = isNaN(temp) ? null : temp;
        weather();
      }).catch(() => { haMood = haCond = haTemp = null; });
  }

  /* top-bar weather from Home Assistant too (15/10/2026, user: "the weather on the top bar is always different from
     ha"): the widget keeps its place and look, but its temperature, condition and icon are HA's. Whole degrees, like
     HA's weather card (clock-weather-card show_decimal: false) and the Nest Hubs ("30°C"; user 15/10/2026); condition in Title Case; icon = the Material Design weather icon HA itself uses, drawn
     white over the widget's own (custom.css .hp-weather[data-ha-icon]). If HA can't be read, the widget is left as is */
  const HA_LABEL = {
    sunny: "Sunny", "clear-night": "Clear", partlycloudy: "Partly Cloudy", cloudy: "Cloudy", fog: "Fog", rainy: "Rainy",
    pouring: "Pouring", lightning: "Lightning", "lightning-rainy": "Thunderstorms", hail: "Hail", snowy: "Snowy",
    "snowy-rainy": "Sleet", windy: "Windy", "windy-variant": "Windy", exceptional: "Exceptional",
  };
  const HA_ICON = { partlycloudy: "partly-cloudy", "clear-night": "night", "lightning-rainy": "lightning-rainy", "snowy-rainy": "snowy-rainy", "windy-variant": "windy-variant", exceptional: "cloudy-alert" };
  function topBarWeather(w) {
    if (!w || !haCond) { if (w) delete w.dataset.haIcon; return; }
    const primary = w.querySelector(".primary-text"), secondary = w.querySelector(".secondary-text");
    if (primary && haTemp !== null) {
      const t = primary.textContent.replace(/-?[\d.,]+\s*°\s*([CF])?/, Math.round(haTemp) + "°$1");
      if (t !== primary.textContent) primary.textContent = t;
    }
    const label = HA_LABEL[haCond];
    if (secondary && label && secondary.textContent !== label) secondary.textContent = label;
    let icon = HA_ICON[haCond] || haCond;
    if (haCond === "partlycloudy" && root.dataset.sky === "night") icon = "night-partly-cloudy";
    const url = 'url("https://cdn.jsdelivr.net/npm/@mdi/svg@7.4.47/svg/weather-' + icon + '.svg")';
    if (w.style.getPropertyValue("--ha-icon") !== url) w.style.setProperty("--ha-icon", url);
    setData(w, "haIcon", icon);
  }

  /* the three extra moods (15/10/2026, from the Nest Hub dashboards): stars on clear nights, drifting soft clouds
     (partly cloudy, cloudy and rain), a warm sun glow on clear days. One layer inside #background, so it sits
     behind the glass and drifts with the wallpaper; looks and timings are in custom.css */
  const FX_HTML = '<div id="hp-fx" aria-hidden="true"><i class="fx-sun"></i><i class="fx-stars fx-a"></i>' +
    '<i class="fx-stars fx-b"></i><i class="fx-cloud fx-c1"></i><i class="fx-cloud fx-c2"></i>' +
    '<i class="fx-cloud fx-c3"></i><i class="fx-cloud fx-c4"></i><i class="fx-cloud fx-c5"></i></div>';
  function fxLayer() {
    const bg = document.getElementById("background");
    if (bg && !bg.querySelector("#hp-fx")) bg.insertAdjacentHTML("beforeend", FX_HTML);
    rainLayer();
  }

  /* rain drops (15/10/2026): built only while it rains or storms, removed after, so dry days cost nothing. The same
     drops every time (fixed seed); looks in custom.css (#hp-rain). 140 drops: the first 100 for rain, all 140 in a storm */
  function rainLayer() {
    const wet = root.dataset.weather === "rain" || root.dataset.weather === "storm";
    const layer = document.getElementById("hp-rain");
    if (!wet) { if (layer) layer.remove(); return; }
    if (layer) return;
    let seed = 20261015;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
    let html = "";
    for (let k = 0; k < 140; k++) {
      const near = k % 3 === 0;  // a third near: longer, brighter, faster
      const len = near ? 90 + rnd() * 70 : 40 + rnd() * 45;
      const dur = near ? 0.55 + rnd() * 0.25 : 0.95 + rnd() * 0.45;
      html += '<i' + (k >= 100 ? ' class="fx-storm"' : "") + ' style="--x:' + (rnd() * 135).toFixed(1) + "%;--l:" + len.toFixed(0) +
        "px;--w:" + (near ? 1.6 : 1.1) + "px;--a:" + (near ? 0.5 + rnd() * 0.25 : 0.22 + rnd() * 0.2).toFixed(2) +
        ";--d:" + dur.toFixed(2) + "s;--t:-" + (rnd() * dur).toFixed(2) + "s;--y:" + (rnd() * 100).toFixed(0) + 'vh"></i>';
    }
    document.body.insertAdjacentHTML("beforeend", '<div id="hp-rain" aria-hidden="true">' + html + "</div>");
  }

  function sky() {
    const h = new Date().getHours();
    setData(root, "sky", preview()[1] || (h >= 22 || h < 5 ? "night" : h < 8 ? "dawn" : h < 17 ? "day" : "dusk"));
  }

  /* mood preview (15/10/2026): add ?mood=clear|partly|cloudy|rain|storm (optionally &sky=day|night|dawn|dusk) to the
     Homepage address to see that mood now, or ?mood=cycle to step through all eight looks every 12 s with a caption.
     Without the parameter nothing changes */
  const PARAMS = new URLSearchParams(location.search);
  // the apps' domain, from the address Homepage is opened on (homepage.example.com -> example.com), so no domain is
  // written in this file; used by the notification banners and the Dock
  const DOMAIN = location.hostname.split(".").slice(-2).join(".");
  const APP = (name) => "https://" + name + "." + DOMAIN;
  const CYCLE = [["clear", "day", "Sun"], ["partly", "day", "Partly Cloudy · Day"], ["cloudy", "day", "Cloudy"],
    ["rain", "day", "Rain"], ["storm", "day", "Storm"], ["clear", "night", "Stars"],
    ["partly", "night", "Partly Cloudy · Night"], ["rain", "night", "Rain · Night"]];
  function preview() {
    const m = PARAMS.get("mood");
    if (m === "cycle") return CYCLE[Math.floor(Date.now() / 12000) % CYCLE.length];
    return m ? [m, PARAMS.get("sky"), "Preview · " + m + (PARAMS.get("sky") ? " · " + PARAMS.get("sky") : "")] : [null, null, null];
  }
  function previewTick() {
    const label = preview()[2];
    if (!label) return;
    weather(); sky();
    let cap = document.getElementById("hp-mood-caption");
    if (!cap) {
      document.body.insertAdjacentHTML("beforeend", '<div id="hp-mood-caption"></div>');
      cap = document.getElementById("hp-mood-caption");
      cap.style.cssText = "position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:50;padding:6px 14px;" +
        "border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font-size:13px;font-weight:600;pointer-events:none;" +
        "-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)";
    }
    if (cap.textContent !== label) cap.textContent = label;
  }

  /* ---------- Calendars lists: "Oct 5" -> "Oct 05", and a date shown once per run of rows ---------- */
  const DATE_LISTS = ["#tautulli_recent_movies", "#tautulli_recent_shows", "#upcomingtv"];
  const SHORT_DAY = /(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d)(?!\d)/gi;
  const LOOKS_LIKE_DATE = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\d{1,2}[\s/-])/i;

  function dateLists() {
    DATE_LISTS.forEach((id) => {
      const list = document.querySelector(id);
      if (!list) return;

      const walker = document.createTreeWalker(list, NodeFilter.SHOW_TEXT);
      for (let node; (node = walker.nextNode());) {
        const fixed = node.textContent.replace(SHORT_DAY, "$1 0$2");
        if (fixed !== node.textContent) node.textContent = fixed;
      }

      let rows = list.querySelectorAll(".flex.flex-row.text-right");
      if (!rows.length) rows = list.querySelectorAll(".flex.flex-row");
      let last = "";
      rows.forEach((row) => {
        const el = row.firstElementChild;
        if (!el) return;
        const date = el.textContent.trim();
        if (!LOOKS_LIKE_DATE.test(date)) return;  // skip titles and other non-date cells
        const repeat = date === last;
        const vis = repeat ? "hidden" : "visible";
        if (el.style.visibility !== vis) el.style.visibility = vis;
        if (!repeat) last = date;
      });
      if (rows.length) setData(list, "ready", "1");  // smooth loading: the list fades in once tidied
    });
  }

  /* ---------- Media Releases: a show with several episodes on one day becomes one row ("· 7 episodes") ---------- */
  const RELEASE_ROWS = 42;  // rows that line Media Releases up with the column beside it (41 left it a row short); services.yaml fetches more so collapsed rows get refilled

  // the event Homepage drew a row from ({ title, date, additional: "S2 E3", color }), read from the row's React
  // props; the row's text is no use for this, as the title cell shows "S2 E3" while the mouse is over it
  function rowEvent(row) {
    const fiberKey = Object.keys(row).find((k) => k.startsWith("__reactFiber$"));
    for (let f = fiberKey && row[fiberKey], i = 0; f && i < 6; f = f.return, i++) {
      const ev = f.memoizedProps && f.memoizedProps.event;
      if (ev) return ev;
    }
    return null;
  }

  function collapseReleases() {
    const list = document.querySelector("#upcomingtv");
    if (!list) return;
    const rows = [...list.querySelectorAll(".flex.flex-row")].filter((r) => r.querySelector(".truncate > .absolute"));
    const groups = new Map();
    let day = "";
    rows.forEach((row) => {
      const title = row.querySelector(".truncate > .absolute");
      const ev = rowEvent(row);
      day = row.firstElementChild.textContent.trim() || day;  // Homepage writes the date on a day's first row only
      const key = ev && ev.title && ev.date && ev.date.toISODate
        ? ev.date.toISODate() + "|" + ev.title
        : day + "|" + title.textContent.trim();  // fallback if Homepage's internals change
      const group = groups.get(key);
      if (group) { group.rows.push(row); setData(row, "dup", "1"); } else { groups.set(key, { title, rows: [row] }); setData(row, "dup", ""); }
    });
    // the kept row says how many episodes it stands for; hovering it lists them all (Homepage's own hover shows the first)
    groups.forEach(({ title, rows: group }) => {
      const n = group.length;
      setData(title, "more", n > 1 ? ` · ${n} episodes` : "");
      const tip = n > 1 ? group.map((r) => (rowEvent(r) || {}).additional).filter(Boolean).join("\n") : "";
      if ((group[0].getAttribute("title") || "") !== tip) {
        if (tip) group[0].setAttribute("title", tip); else group[0].removeAttribute("title");
      }
    });
    // one dot per colour per day (TV cyan, films amber), like the Recently Downloaded lists' one dot per day
    let shown = 0, dotDay = "", dots = new Set();
    rows.forEach((row) => {
      const display = row.dataset.dup === "1" || ++shown > RELEASE_ROWS ? "none" : "";
      if (row.style.display !== display) row.style.display = display;
      const dot = row.children[1];
      if (!dot || display) return;
      const date = row.firstElementChild.textContent.trim();
      if (date && date !== dotDay) { dotDay = date; dots = new Set(); }
      const colour = (dot.innerHTML.match(/bg-[a-z]+-\d+/) || [""])[0];
      const vis = dots.has(colour) ? "hidden" : "";
      dots.add(colour);
      if (dot.style.visibility !== vis) dot.style.visibility = vis;
    });
    if (rows.length) setData(list, "ready", "1");  // smooth loading: fades in only after collapsing
  }

  /* ---------- widget labels that don't match the rest: PBS "Memory" (Proxmox and Synology say "MEM"),
     Caddy's sentence-case "Current requests" / "Failed requests" (every other label is Title Case),
     UniFi's "LAN Users" / "WLAN Users", which count connected clients ("Devices" there means UniFi gear) ---------- */
  const LABELS = [
    ["Proxmox Backup", { "Memory": "MEM" }],
    ["Caddy", { "Current requests": "Current Requests", "Failed requests": "Failed Requests" }],
    ["UniFi", { "LAN Users": "LAN Clients", "WLAN Users": "WLAN Clients" }],
  ];

  function widgetLabels() {
    document.querySelectorAll("li.service").forEach((li) => {
      const name = li.querySelector(".service-name");
      const hit = name && LABELS.find(([service]) => name.textContent.includes(service));
      if (!hit) return;
      li.querySelectorAll(".service-block div, .service-block span").forEach((el) => {
        const to = !el.children.length && hit[1][el.textContent.trim()];
        if (to) el.textContent = to;
      });
    });
  }

  /* ---------- phones: an app tile's name shrinks until it fits its tile (12px down to 9px), so long
     names ("Audiobookshelf", "Free Games Claimer") show whole instead of ending in "..." ---------- */
  /* ---------- money: "SGD 83.43" -> "$83.43" in widget figures (Wallos; Homepage prints the ISO code); plain "$"
     everywhere since 08/10/2026 (was "S$", 07/10/2026) ---------- */
  function currency() {
    document.querySelectorAll("li.service .service-block *").forEach((el) => {
      if (el.children.length) return;
      const t = el.textContent;
      if (/^\s*SGD[\s\u00a0]*/.test(t)) el.textContent = t.replace(/^\s*SGD[\s\u00a0]*/, "$");
    });
  }
  function fitNames() {
    document.querySelectorAll('.services-group[data-acc="apps"] li.service .service-name').forEach((name) => {
      if (!PHONE.matches) { if (name.style.fontSize) name.style.removeProperty("font-size"); return; }
      const room = String((name.closest(".service-card") || name).clientWidth);
      if (!name.clientWidth || (name.dataset.fitText === name.textContent && name.dataset.fitRoom === room)) return;  // hidden, or already fitted
      name.style.removeProperty("font-size");  // the phone CSS sets 12px !important, so the fitted size is !important too
      // measured on the text itself, with 4 px clear each side: a name exactly as wide as its tile (Channel Manager)
      // read as spilling over the tile's edge (16/10/2026)
      const range = document.createRange();
      range.selectNodeContents(name);
      const textW = () => range.getBoundingClientRect().width;
      const tile = (name.closest(".service-card") || name).clientWidth;  // the tile, not the name (its box follows the text)
      for (let px = 12; px > 9 && textW() > tile - 8; px -= 0.5) name.style.setProperty("font-size", (px - 0.5) + "px", "important");
      name.dataset.fitText = name.textContent;
      name.dataset.fitRoom = room;
    });
  }

  /* ---------- desktop: a card whose figure boxes don't fit (Technitium, Wallos, Maintainerr ... on screens
     below ~2560px) first gets tighter boxes, then smaller figures (down to 88%), then two rows of figures;
     cards that fit are left alone ---------- */
  const FIT_MIN = 0.88;  // below this the figures read as too small next to the cards that fit

  /* ---------- long card figures glide (16/10/2026, user): the Gotify card's Latest Message (was two lines) stays on
     one line and, when too long, glides back and forth with a soft fade at
     the edge, like the Live Activity boxes (custom.css .hp-glide). The text node stays where Homepage put it:
     the glide is a text-indent animation, so Homepage can keep updating the value ---------- */
  const GLIDE = [["Gotify", "Latest Message"]];
  function glideValues() {
    GLIDE.forEach(([card, label]) => document.querySelectorAll('li.service[data-name="' + card + '"] .service-block').forEach((b) => {
      if ((b.querySelector(".service-block-label")?.textContent || "").trim() !== label) return;
      const v = b.querySelector(".service-block-value");
      if (!v) return;
      b.classList.add("hp-glide-block");
      const key = v.textContent + "|" + v.clientWidth + "|" + getComputedStyle(v).fontSize;  // fitBlocks may shrink the font
      if (!v.clientWidth || v.dataset.glideKey === key) return;  // hidden tab, or unchanged
      v.dataset.glideKey = key;
      v.classList.add("hp-glide");
      v.classList.remove("hp-glide-on");
      const over = v.scrollWidth - v.clientWidth;
      if (over > 2) {
        // past the end by the fade's width (the right 12%, custom.css), so the last letter stops clear of it (user 17/10/2026)
        v.style.setProperty("--shift", -(over + Math.ceil(v.clientWidth * 0.12)) + "px");
        v.style.setProperty("--glide", Math.max(2, over / 30).toFixed(1) + "s");  // about 30 px a second, like the Live Activities
        v.classList.add("hp-glide-on");
      }
    }));
  }

  /* ---------- top bar right box (17/10/2026): one glass shape behind the weather, date and time, drawn by
     #information-widgets-right::before from the weather's left edge (custom.css); this keeps that edge current as the
     Live Activities come and go or the window changes size ---------- */
  let rightBoxWatch = null;
  function rightBox() {
    const row = document.getElementById("information-widgets-right");
    if (!row || !row.querySelector(".hp-weather")) return;
    const set = () => {  // looked up each time: Homepage can replace the weather widget when it refreshes
      const w = row.querySelector(".hp-weather");
      if (!w) return;
      const left = Math.round(w.getBoundingClientRect().left - row.getBoundingClientRect().left) + "px";  // whole pixels: even edges
      if (row.style.getPropertyValue("--tb-box-left") !== left) row.style.setProperty("--tb-box-left", left);
    };
    set();
    if (!rightBoxWatch && window.ResizeObserver) { rightBoxWatch = new ResizeObserver(set); rightBoxWatch.observe(row); }
  }

  function fitBlocks() {
    document.querySelectorAll("li.service .service-container").forEach((cont) => {
      const blocks = [...cont.children].filter((b) => b.classList.contains("service-block"));
      const texts = blocks.flatMap((b) => [...b.children]);
      const reset = () => {
        cont.classList.remove("fit-tight", "fit-wrap");
        texts.forEach((t) => t.style.removeProperty("font-size"));
      };
      if (PHONE.matches || !blocks.length) { if (cont.dataset.fitKey) { reset(); delete cont.dataset.fitKey; } return; }
      const key = cont.clientWidth + "|" + cont.textContent;
      if (!cont.clientWidth || cont.dataset.fitKey === key) return;  // hidden tab, or already fitted
      reset();
      const over = () => cont.scrollWidth > cont.clientWidth + 1;
      if (over()) {
        cont.classList.add("fit-tight");
        const base = texts.map((t) => parseFloat(getComputedStyle(t).fontSize));
        for (let f = 0.98; f >= FIT_MIN && over(); f -= 0.02) {
          texts.forEach((t, i) => t.style.setProperty("font-size", (base[i] * f).toFixed(1) + "px", "important"));
        }
        if (over()) { texts.forEach((t) => t.style.removeProperty("font-size")); cont.classList.add("fit-wrap"); }
      }
      cont.dataset.fitKey = key;
    });
  }

  /* ---------- TitleCardMaker: thousands separators ("12345" -> "12,345") ---------- */
  function tcmNumbers() {
    const widget = document.querySelector('#titlecardmaker, [data-name="TitleCardMaker"]');
    if (!widget) return;
    widget.querySelectorAll("div, span, p").forEach((el) => {
      if (el.children.length) return;
      const text = el.textContent.trim();
      if (/^\d{4,}$/.test(text)) el.textContent = text.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    });
  }

  /* ---------- Gotify card, Latest box: CrowdSec alerts arrive as "🚨 crowdsecurity/http-wordpress-scan";
     show just "http-wordpress-scan" (08/10/2026) ---------- */
  function gotifyLatest() {
    const card = document.querySelector('li.service[data-name="Gotify"]');
    if (!card) return;
    const units = { second: "sec", minute: "min", hour: "hr" };  // "hr" and "min" everywhere (user 15/10/2026); days and longer stay whole words
    card.querySelectorAll(".service-block-value").forEach((el) => {
      // edit the text node itself so React can still update it on the next refresh
      el.childNodes.forEach((n) => {
        if (n.nodeType !== 3) return;
        // "12 minutes ago" -> "12 min" (the label says "Last Received"; 10/10/2026, "ago" dropped 15/10/2026)
        const short = n.nodeValue.replace(/^\s*🚨\s*crowdsecurity\//, "")
          .replace(/\b(\d+) (second|minute|hour)s? ago\b/, (m, num, u) => num + " " + units[u])
          .replace(/\b(\d+) (day|week|month|year)(s?) ago\b/, "$1 $2$3");
        if (short !== n.nodeValue) n.nodeValue = short;
      });
    });
  }

  /* ---------- Gotify card "Received" (10/10/2026): Homepage only redraws a box when its data changes, so
     "3 min ago" froze between messages. Worked out here instead, from the count file (written every 15 s by
     extras/gotify-count.sh on the Docker host), re-read every 15 s ---------- */
  let gotifyDate = null;
  function gotifyAgo(ms) {
    // no "ago": the labels already say it ("Last Received", "Last Reading"); user 15/10/2026
    const s = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (s < 60) return "Now";
    const m = Math.floor(s / 60);
    if (m < 60) return m + " min";
    const h = Math.floor(m / 60);
    const d = Math.floor(h / 24);
    return h < 24 ? h + " hr" : d + (d === 1 ? " day" : " days");
  }
  function gotifyReceived() {
    if (gotifyDate === null) return;
    const card = document.querySelector('li.service[data-name="Gotify"]');
    const block = card && [...card.querySelectorAll(".service-container:first-of-type > .service-block, .service-block")]
      .find((b) => /^(last )?received$/i.test((b.querySelector(".service-block-label")?.textContent || "").trim()));
    const value = block && block.querySelector(".service-block-value");
    if (!value) return;
    const text = gotifyAgo(gotifyDate);
    const node = [...value.childNodes].find((n) => n.nodeType === 3);
    if (node && node.nodeValue !== text) node.nodeValue = text;  // the text node itself, so React can still update it
  }
  function gotifyPoll() {
    if (!document.querySelector('li.service[data-name="Gotify"]')) return;
    fetch("/images/gotify-count.json", { cache: "no-store" }).then((r) => r.json()).then((d) => {
      const t = Date.parse(d.latest_date);
      if (!isNaN(t)) { gotifyDate = t; gotifyReceived(); }
    }).catch(() => {});
  }

  /* ---------- Scrutiny card "Last Reading" (15/10/2026): readings come once a day, so Homepage's own
     "46 minutes ago" would freeze for hours on an open page. Worked out here like Gotify's Received, in the
     same short style ("45 min", no "ago" since 15/10/2026), from the widget's own data via Homepage's proxy, re-read every 60 s ---------- */
  let scrutinyDate = null, scrutinyHot = null, scrutinyHours = null;
  function scrutinyReading() {
    if (scrutinyDate === null) return;
    const card = document.querySelector('li.service[data-name="Scrutiny"]');
    if (!card) return;
    const set = (label, text) => {
      const block = [...card.querySelectorAll(".service-block")]
        .find((b) => (b.querySelector(".service-block-label")?.textContent || "").trim() === label);
      const node = block && [...block.querySelector(".service-block-value").childNodes].find((n) => n.nodeType === 3);
      if (node && node.nodeValue !== text) node.nodeValue = text;  // the text node itself, so React can still update it
    };
    set("Last Reading", gotifyAgo(scrutinyDate));
    if (scrutinyHot !== null) set("Hottest Drive", scrutinyHot + " °C");
    if (scrutinyHours !== null) set("Oldest Drive", scrutinyHours.toLocaleString("en") + " hr");
  }
  /* all drives (15/10/2026): Proxmox NVMe + the NAS's four; archived drives left out like the widget's counts */
  let scrutinyAsked = false;  // a read is under way (the card can appear many times a second while the page builds)
  function scrutinyPoll() {
    if (!document.querySelector('li.service[data-name="Scrutiny"]') || scrutinyAsked) return;
    scrutinyAsked = true;
    fetch("/api/services/proxy?group=Infrastructure&service=Scrutiny&index=1", { cache: "no-store" })
      .then((r) => r.json()).then((d) => {
        const drives = Object.values((d.data || {}).summary || {}).filter((x) => !(x.device || {}).archived);
        const times = drives.map((x) => Date.parse((x.smart || {}).collector_date)).filter((t) => !isNaN(t));
        const temps = drives.map((x) => (x.smart || {}).temp).filter((t) => typeof t === "number" && t > 0);
        const hours = drives.map((x) => (x.smart || {}).power_on_hours).filter((h) => typeof h === "number");
        if (!times.length) return;
        scrutinyDate = Math.min(...times);  // the oldest of the latest readings: a collector that stops shows here
        scrutinyHot = temps.length ? Math.max(...temps) : null;
        scrutinyHours = hours.length ? Math.max(...hours) : null;
        scrutinyReading();
      }).catch(() => {}).finally(() => { scrutinyAsked = false; });
  }

  /* ---------- Technitium cards: the widget writes "58 (0.02%)"; show just the count (08/10/2026) ---------- */
  function technitiumCounts() {
    document.querySelectorAll('li.service[data-name^="Technitium"] .service-block-value').forEach((el) => {
      el.childNodes.forEach((n) => {
        if (n.nodeType !== 3) return;
        const short = n.nodeValue.replace(/\s*\([\d.,]+\s*%\)\s*$/, "");
        if (short !== n.nodeValue) n.nodeValue = short;
      });
    });
  }

  /* ---------- figures the user prefers plain (08/10/2026): Komodo and Proxmox write "running / total"
     ("49 / 49") and Seerr "open / all" issues ("0 / 0"), shown as just the first number (problems show in
     Komodo's Down/Unhealthy row);
     SABnzbd's idle "0:00:00" Time Left shows as "–"; Audiobookshelf's two "Duration" labels say which, in hours; Immich storage in GB.
     Text nodes are edited in place so React keeps updating them ---------- */
  function editText(el, fn) {
    el.childNodes.forEach((n) => {
      if (n.nodeType !== 3) return;
      const v = fn(n.nodeValue);
      if (v !== n.nodeValue) n.nodeValue = v;
    });
  }

  // "1d3h" / "15h26m" -> whole hours ("27h", "15h"); anything else is left as it is
  function toHours(t) {
    const m = t.trim().match(/^(?:(\d+)d)?\s*(?:(\d+)h)?\s*(?:(\d+)m)?\s*(?:\d+s)?$/);
    if (!m || !(m[1] || m[2])) return t;
    return Math.round((+m[1] || 0) * 24 + (+m[2] || 0) + (+m[3] || 0) / 60).toLocaleString("en") + " hr";
  }

  /* UniFi card (15/10/2026, user): WAN "UP" -> "Up", and Uptime in whole hours ("58 hr") instead of "2.4 Days". The
     exact uptime (seconds) comes from the UniFi data the widget itself reads (gw_system-stats), so the hours are not
     rounded from a tenth of a day; until it arrives, the widget's days are converted */
  let unifiUptime = null;  // [seconds, when read]
  function unifiPoll() {
    if (!document.querySelector('li.service[data-name="UniFi"]')) return;
    fetch("/api/services/proxy?group=Infrastructure&service=UniFi&index=0&endpoint=stat/sites", { cache: "no-store" })
      .then((r) => r.json()).then((d) => {
        let up = null;
        (function walk(o) {
          if (up !== null || !o || typeof o !== "object") return;
          if (o["gw_system-stats"] && o["gw_system-stats"].uptime) { up = parseFloat(o["gw_system-stats"].uptime); return; }
          Object.values(o).forEach(walk);
        })(d);
        if (up !== null && !isNaN(up)) { unifiUptime = [up, Date.now()]; unifiFigures(); }
      }).catch(() => {});
  }
  /* Synology Server uptime in hours like UniFi (15/10/2026): "4 Days" -> "109 hr", from the widget's own
     system_info (up_time "108:33:48"), re-read every minute */
  let synoUptime = null;  // [seconds, when read]
  /* trend lines (16/10/2026): the last 24 hours of CPU and memory as a faint line along the bottom of those figures
     on the Home tab's server cards, like the small charts in macOS's Activity Monitor widgets. The readings come from
     the beszel-summary helper's /history (Beszel's 20-minute readings, 72 a day) through the hidden third widget on the
     Beszel card, read every 10 minutes. Each line is a small SVG set as the figure block's background through a CSS
     variable, so nothing is added inside Homepage's own blocks and nothing moves. Hover a figure for the day's range */
  const TREND_CARDS = { "Proxmox Server": "Proxmox", "Synology Server": "Synology", "Proxmox Backup Server": "PBS" };
  const TREND_KEYS = { CPU: "cpu", MEM: "mem" };
  let trendData = null;
  function trendPoll() {
    proxy("group=Infrastructure&service=Beszel&index=2").then((d) => {
      if (d && d.updated) { trendData = d; trendDraw(); }
    });
  }
  function trendSvg(vals, minSpan) {
    let lo = Math.min(...vals), hi = Math.max(...vals);
    if (hi - lo < minSpan) { const mid = (hi + lo) / 2; lo = Math.max(0, mid - minSpan / 2); hi = lo + minSpan; }
    const W = 144, H = 24, n = vals.length;
    const pts = vals.map((v, i) => (i * W / (n - 1)).toFixed(1) + "," + (H - 2 - (v - lo) / (hi - lo) * (H - 4)).toFixed(1));
    const line = "M" + pts.join(" L");
    return "url(\"data:image/svg+xml," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none">' +
      '<defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a84ff" stop-opacity="0.28"/>' +
      '<stop offset="1" stop-color="#0a84ff" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + line + " L" + W + "," + H + " L0," + H + ' Z" fill="url(#f)"/>' +
      '<path d="' + line + '" fill="none" stroke="#409cff" stroke-opacity="0.75" stroke-width="1.25" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>' +
      "</svg>") + "\")";
  }
  function trendDraw() {
    if (!trendData) return;
    for (const [card, sys] of Object.entries(TREND_CARDS)) {
      const h = trendData[sys];
      if (!h) continue;
      document.querySelectorAll('li.service[data-name="' + card + '"] .service-block').forEach((b) => {
        const k = TREND_KEYS[(b.querySelector(".service-block-label")?.textContent || "").trim()];
        const vals = k && h[k];
        if (!vals || vals.length < 2) return;
        const stamp = trendData.updated + k;
        if (b.dataset.trend === stamp) return;
        b.style.setProperty("--hp-trend", trendSvg(vals, k === "cpu" ? 6 : 3));
        b.dataset.trend = stamp;
        const lo = Math.round(Math.min(...vals)), hi = Math.round(Math.max(...vals));
        b.title = (k === "cpu" ? "CPU" : "Memory") + ", last 24 hr: " + lo + "% to " + hi + "%";
      });
    }
  }
  function synoPoll() {
    if (!document.querySelector('li.service[data-name="Synology Server"]')) return;
    fetch("/api/services/proxy?group=Home&service=Synology%20Server&index=0&endpoint=system_info", { cache: "no-store" })
      .then((r) => r.json()).then((d) => {
        const m = String(((d && d.data) || d || {}).up_time || "").match(/^(\d+):(\d+):(\d+)$/);
        if (m) { synoUptime = [+m[1] * 3600 + +m[2] * 60 + +m[3], Date.now()]; unifiFigures(); }
      }).catch(() => {});
  }
  function unifiFigures() {
    document.querySelectorAll('li.service[data-name="UniFi"] .service-block').forEach((b) => {
      const label = (b.querySelector(".service-block-label")?.textContent || "").trim();
      const value = b.querySelector(".service-block-value");
      if (!value) return;
      if (label === "WAN") editText(value, (t) => (/^\s*[A-Z]+\s*$/.test(t) ? t.trim().charAt(0) + t.trim().slice(1).toLowerCase() : t));
      if (label === "Uptime") editText(value, (t) => {
        if (unifiUptime) return Math.round((unifiUptime[0] + (Date.now() - unifiUptime[1]) / 1000) / 3600).toLocaleString("en") + " hr";
        const m = t.match(/^\s*([\d.]+)\s*(day|hour)/i);
        return m ? Math.round(parseFloat(m[1]) * (/day/i.test(m[2]) ? 24 : 1)).toLocaleString("en") + " hr" : t;
      });
    });
    if (synoUptime) document.querySelectorAll('li.service[data-name="Synology Server"] .service-block').forEach((b) => {
      const value = b.querySelector(".service-block-value");
      if (value && (b.querySelector(".service-block-label")?.textContent || "").trim() === "Uptime")
        editText(value, () => Math.round((synoUptime[0] + (Date.now() - synoUptime[1]) / 1000) / 3600).toLocaleString("en") + " hr");
    });
  }

  function runningOnly() {
    document.querySelectorAll('li.service:is([data-name="Komodo"], [data-name="Proxmox Server"], [data-name="Seerr"], [data-name="Beszel"]) .service-block-value')
      .forEach((el) => editText(el, (t) => t.replace(/^\s*([\d,]+)\s*\/\s*[\d,]+\s*$/, "$1")));
    // Beszel: "13.52%" -> "14%", whole percentages like the other cards (user, 15/10/2026)
    document.querySelectorAll('li.service[data-name="Beszel"] .service-block-value')
      .forEach((el) => editText(el, (t) => t.replace(/^\s*(\d+(?:\.\d+)?)\s*%\s*$/, (m, n) => Math.round(+n) + "%")));
    document.querySelectorAll('li.service:is([data-name="SABnzbd"], [data-name="nzbfast"]) .service-block-value')
      .forEach((el) => editText(el, (t) => (/^\s*0:00:00\s*$/.test(t) ? "–" : t)));
    document.querySelectorAll('li.service[data-name="Audiobookshelf"] .service-block').forEach((b) => {
      const label = b.querySelector(".service-block-label");
      const prev = b.previousElementSibling && b.previousElementSibling.querySelector(".service-block-label");
      if (!label || !prev) return;
      const kind = { Podcasts: "Podcast Length", Books: "Book Length" }[prev.textContent.trim()];
      if (!kind) return;
      editText(label, (t) => (t.trim() === "Duration" ? kind : t));
      // "1d3h" -> "27 hr": whole hours read better than days + hours (user, 08/10/2026)
      const value = b.querySelector(".service-block-value");
      if (value) editText(value, toHours);
    });
    // Home Assistant card: HA states are lower case ("locked", "docked"); show them in Title Case like the rest
    document.querySelectorAll('li.service[data-name="Home Assistant"] .service-block-value')
      .forEach((el) => editText(el, (t) => t.replace(/^(\s*)([a-z])/, (m, s, c) => s + c.toUpperCase())));
    // Server Cost always with two decimals ("$16.7/mo" -> "$16.70/mo": Home Assistant stores 16.70 as 16.7; user 16/10/2026)
    document.querySelectorAll('li.service[data-name="Home Assistant"] .service-block').forEach((b) => {
      if ((b.querySelector(".service-block-label")?.textContent || "").trim() !== "Server Cost") return;
      const value = b.querySelector(".service-block-value");
      if (value) editText(value, (t) => t.replace(/\$(\d+(?:\.\d+)?)/, (m, n) => "$" + (+n).toFixed(2)));
    });
    // Immich storage in decimal units like drives and phones ("65.7 GiB" -> "70.5 GB")
    document.querySelectorAll('li.service[data-name="Immich"] .service-block-value').forEach((el) => editText(el, (t) => {
      const m = t.trim().match(/^([\d.,]+)\s*(KiB|MiB|GiB|TiB)$/);
      if (!m) return t;
      const bytes = parseFloat(m[1].replace(/,/g, "")) * 1024 ** ({ KiB: 1, MiB: 2, GiB: 3, TiB: 4 }[m[2]]);
      const [n, unit] = bytes >= 1e12 ? [bytes / 1e12, "TB"] : bytes >= 1e9 ? [bytes / 1e9, "GB"] : [bytes / 1e6, "MB"];
      return n.toFixed(1) + " " + unit;
    }));
  }

  /* ---------- "All Stats" switch and section folds (08/10/2026): an iOS-style switch at the end of the
     Infrastructure heading is on while every section shows its figures, and folds or opens them all at once;
     clicking a section's heading (chevron) folds just that section. Infrastructure always keeps its figures.
     Folded sections are remembered in this browser. Desktop only (phones have their own layout) ---------- */
  const STATS_KEY = "homepage-stats-folded";  // JSON list of folded section names
  const STATS_GROUPS = ["Networking & Security", "Media Acquisition", "Media Tools", "Personal & Productivity", "Utilities"];
  const CHEVRON = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function groupName(g) {
    return (((g.querySelector(".service-group-name") || {}).firstChild || {}).textContent || "").trim();
  }
  function readFolded() {
    try {
      const v = JSON.parse(localStorage.getItem(STATS_KEY) || "null");
      if (Array.isArray(v)) return v.filter((n) => STATS_GROUPS.includes(n));
      if (localStorage.getItem("homepage-stats") === "off") return STATS_GROUPS.slice();  // the earlier all-or-nothing switch
    } catch (e) { /* storage blocked: everything unfolded */ }
    return [];
  }
  function saveFolded(list) {
    try { localStorage.setItem(STATS_KEY, JSON.stringify(list)); } catch (e) { /* not remembered */ }
  }
  function setAttr(el, name, value) {
    if (el && el.getAttribute(name) !== value) el.setAttribute(name, value);
  }
  function applyFolds(folded) {
    document.querySelectorAll(".services-group.stats-optional").forEach((g) => {
      const isFolded = folded.includes(groupName(g));
      g.classList.toggle("stats-folded", isFolded);
      setAttr(g.querySelector(".stats-fold"), "aria-expanded", String(!isFolded));
    });
    setAttr(document.querySelector(".stats-switch"), "aria-checked", String(folded.length === 0));  // on = every section open
  }

  function statsSwitch() {
    document.querySelectorAll(".services-group").forEach((g) => {
      const name = groupName(g);
      const optional = STATS_GROUPS.includes(name);
      g.classList.toggle("stats-optional", optional);
      const head = g.querySelector(".service-group-name");
      if (!optional || !head || head.querySelector(".stats-fold")) return;
      const chev = document.createElement("button");
      chev.type = "button";
      chev.className = "stats-fold";
      chev.setAttribute("aria-label", "Show or hide the figures in " + name);
      chev.innerHTML = CHEVRON;
      head.appendChild(chev);
      head.classList.add("stats-fold-head");
      head.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const folded = readFolded();
        const i = folded.indexOf(name);
        if (i === -1) folded.push(name); else folded.splice(i, 1);
        saveFolded(folded);
        applyFolds(folded);
      });
    });
    const infra = [...document.querySelectorAll(".service-group-name")]
      .find((h) => ((h.firstChild || {}).textContent || "").trim() === "Infrastructure");
    if (infra && !infra.querySelector(".stats-switch")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stats-switch";
      btn.setAttribute("role", "switch");
      btn.innerHTML = '<span class="stats-switch-label">All Stats</span><span class="stats-switch-track"><span class="stats-switch-knob"></span></span>';
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const next = readFolded().length === 0 ? STATS_GROUPS.slice() : [];  // all open: fold all; any folded: open all
        saveFolded(next);
        applyFolds(next);
      });
      infra.appendChild(btn);
    }
    applyFolds(readFolded());
  }

  /* ---------- phone Apps fold (17/12/2026, user): tap the Apps heading (chevron) to fold or open the app tiles
     on the Mobile tab; remembered in this browser ---------- */
  const APPS_KEY = "homepage-apps-folded";  // "1" while folded
  function appsFold() {
    const g = [...document.querySelectorAll(".services-group")].find((x) => groupName(x) === "Apps");
    const head = g && g.querySelector(".service-group-name");
    if (!head) return;
    let folded = false;
    try { folded = localStorage.getItem(APPS_KEY) === "1"; } catch (e) { /* storage blocked: open */ }
    if (!head.querySelector(".apps-fold")) {
      const chev = document.createElement("button");
      chev.type = "button";
      chev.className = "apps-fold";
      chev.setAttribute("aria-label", "Show or hide the apps");
      chev.innerHTML = CHEVRON;
      head.appendChild(chev);
      head.classList.add("apps-fold-head");
      head.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const next = !g.classList.contains("apps-folded");
        try { localStorage.setItem(APPS_KEY, next ? "1" : "0"); } catch (err) { /* not remembered */ }
        g.classList.toggle("apps-folded", next);
        setAttr(chev, "aria-expanded", String(!next));
      });
    }
    g.classList.toggle("apps-folded", folded);
    setAttr(head.querySelector(".apps-fold"), "aria-expanded", String(!folded));
  }

  /* ---------- notification banners (15/10/2026, Apple touches): a new Gotify message slides in at the top
     right like a macOS banner. Read every 15 s from the Gotify card's own widget through Homepage's proxy, so
     it works on every tab. The first read only notes the newest message; priority 0-3 stays quiet (as on the
     phone); 8 and up stays until closed. Click opens Gotify. ?note=test shows a sample banner.
     App names and icons follow the From remap on the Gotify card in services.yaml: keep the two in step ---------- */
  const NOTE_APPS = {
    4: ["Radarr", "radarr"], 5: ["Sonarr", "sonarr"], 7: ["CrowdSec", "crowdsec"], 8: ["Tautulli", "tautulli"],
    10: ["Wallos", "wallos"], 11: ["Free Games", null], 13: ["Seerr", "seerr"], 16: ["Komodo", "komodo"],
    17: ["Maintainerr", "maintainerr"], 18: ["PBS", "proxmox"], 19: ["Bazarr", "bazarr"], 20: ["Prowlarr", "prowlarr"],
    22: ["BookStack", "bookstack"], 23: ["Authentik", "authentik"], 24: ["Gatus", "gatus"], 25: ["Synology", "synology"],
    26: ["Bambuddy", null], 27: ["PosterFlow", null], 29: ["Healthchecks", "healthchecks"],
  };
  const ICON_URL = (slug) => "https://cdn.jsdelivr.net/gh/selfhst/icons/webp/" + slug + ".webp";
  let noteLast = null;
  function plainText(s) {
    return String(s || "").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`#>]+/g, "").replace(/\s+/g, " ").trim();
  }
  function showNote(m) {
    let box = document.getElementById("hp-notes");
    if (!box) {
      document.body.insertAdjacentHTML("beforeend", '<div id="hp-notes" aria-live="polite"></div>');
      box = document.getElementById("hp-notes");
    }
    const [app, slug] = NOTE_APPS[m.appid] || ["Gotify", null];
    const note = document.createElement("div");
    note.className = "hp-note";
    note.setAttribute("role", "status");
    note.innerHTML = '<img class="hp-note-icon" alt=""><div class="hp-note-body"><div class="hp-note-head">' +
      '<span class="hp-note-app"></span><span class="hp-note-time">Now</span></div>' +
      '<div class="hp-note-title"></div><div class="hp-note-msg"></div></div>' +
      '<button class="hp-note-close" type="button" aria-label="Close">×</button>';
    const img = note.querySelector("img");
    img.onerror = () => { img.onerror = null; img.src = ICON_URL("gotify"); };
    img.src = ICON_URL(slug || "gotify");
    // message text goes in as text, never as HTML
    note.querySelector(".hp-note-app").textContent = app;
    note.querySelector(".hp-note-title").textContent = plainText(m.title) || app;
    const msg = plainText(m.message);
    if (msg) note.querySelector(".hp-note-msg").textContent = msg; else note.querySelector(".hp-note-msg").remove();
    const close = () => { note.classList.add("hp-note-out"); setTimeout(() => note.remove(), 350); };
    note.querySelector(".hp-note-close").addEventListener("click", (e) => { e.stopPropagation(); close(); });
    note.addEventListener("click", () => { window.open(APP("gotify"), "_blank", "noopener"); close(); });
    if ((m.priority || 0) >= 8) note.dataset.sticky = "1";
    else {
      let timer = setTimeout(close, 7000);
      note.addEventListener("mouseenter", () => clearTimeout(timer));
      note.addEventListener("mouseleave", () => { timer = setTimeout(close, 3000); });
    }
    box.prepend(note);
    [...box.children].slice(3).forEach((n) => n.remove());  // at most three on screen, like Notification Centre's stack
  }
  function notesPoll() {
    fetch("/api/services/proxy?group=Infrastructure&service=Gotify&index=0", { cache: "no-store" })
      .then((r) => r.json()).then((d) => {
        const m = (d.messages || [])[0];
        if (!m || typeof m.id !== "number") return;
        const first = noteLast === null;
        if (!first && m.id <= noteLast) return;
        noteLast = m.id;
        if (first || document.hidden || (m.priority || 0) < 4) return;
        showNote(m);
      }).catch(() => {});
  }

  /* ---------- Dock (15/10/2026; on for everyone on desktop since the same day, ?dock=0 hides it and brings the
     Bookmarks tab back): favourite apps, then the Bookmarks tab's groups as
     macOS Stacks, in a frosted bar at the bottom. Icons grow under the pointer like the macOS Dock's magnification
     and a label shows above. An app click bounces the icon while it opens in a new tab; a Stack click opens a
     frosted grid of that group's links above the Dock (Esc or a click elsewhere closes it). The Stacks read the
     groups live from Homepage (/api/services), so they always match services.yaml; only their names and order
     are listed here ---------- */
  // the Dock's icon size at rest in px (the icons are drawn at 1.5 x and shown scaled); ?docksize=60 previews another
  const DOCK_SIZE = Math.min(96, Math.max(40, parseInt(PARAMS.get("docksize"), 10) || 64));  // 64 px (user 16/10/2026; was 52)
  root.style.setProperty("--ds", DOCK_SIZE + "px");
  // the four apps used most (user 16/10/2026: "komodo, proxmox, home assistant, unifi"); was 11. Outline icons 15/12/2026;
  // colour icons (gradient on a tinted chip) on trial since 16/12/2026
  const DOCK = [
    ["Komodo", APP("komodo"), "/images/icons/colour/komodo.svg"], ["Proxmox", APP("proxmox"), "/images/icons/colour/proxmox.svg"],
    ["Home Assistant", APP("homeassistant"), "/images/icons/colour/home-assistant.svg"], ["UniFi", APP("unifi"), "/images/icons/colour/ubiquiti-unifi.svg"],
  ];
  const STACKS = ["Homelab", "Homelab Help", "Tools", "Reference", "Work & Admin", "Social & Media", "Shopping", "3D Printing"];
  // each Stack's symbol and colour (16/12/2026): one outline symbol on a tinted chip with the app count, instead of four
  // tiny app icons (server, lifebuoy, wrench, book, briefcase, chat, bag, cube; paths on a 24 grid)
  const STACK_LOOK = {
    "Homelab": ["#64d2ff", "M8.6 5.9L8.6 6.4L8.5 6.8L8.2 7.1L7.8 7.3L7.4 7.3L7 7.2L6.6 6.9L6.4 6.6L6.4 6.1L6.5 5.7L6.8 5.4L7.2 5.2L7.6 5.2L8 5.3L8.4 5.6Z M5.5 2.2L18.7 2.2L19.6 2.4L20.4 3.2L20.7 3.8L20.9 4.5L20.8 8.3L20.7 8.9L20.3 9.5L20.7 10.1L20.8 11.0L20.8 14.7L20.6 15.6L20.3 16.0L19.8 16.4L18.9 16.8L12.8 16.9L12.8 19.1L12.7 19.4L12.5 19.6L19.2 19.7L19.6 19.9L19.8 20.3L19.8 20.8L19.5 21.2L19 21.4L5 21.4L4.6 21.2L4.3 21.0L4.2 20.6L4.2 20.2L4.5 19.8L4.8 19.7L11.5 19.6L11.3 19.4L11.2 19.1L11.2 16.9L5 16.8L4.4 16.6L4 16.3L3.6 15.8L3.3 15.2L3.1 14.5L3.2 10.8L3.3 10.1L3.7 9.5L3.3 8.9L3.2 8.2L3.2 4.1L3.4 3.4L4 2.7L4.6 2.3Z M18.5 10.3L5.3 10.4L5 10.6L4.9 10.9L4.9 14.7L5.1 15.0L5.5 15.2L18.7 15.1L19 14.9L19.1 14.6L19.1 11.0L19 10.5Z M18.7 3.9L5.3 3.9L5 4.1L4.9 4.4L4.9 8.2L5.1 8.5L5.5 8.7L18.7 8.6L19 8.4L19.1 8.1L19.1 4.5L19 4.1Z M16.7 7.1L10.9 7.1L10.6 7.0L10.3 6.8L10.2 6.5L10.2 6.2L10.4 5.6L10.9 5.4L16.6 5.4L17.1 5.6L17.3 6.2L17.2 6.7Z M8.6 12.4L8.6 12.9L8.5 13.3L8.2 13.6L7.8 13.8L7.4 13.8L7 13.7L6.6 13.4L6.4 13.1L6.4 12.6L6.5 12.2L6.8 11.9L7.2 11.7L7.6 11.7L8 11.8L8.4 12.1Z M16.7 13.6L10.9 13.6L10.6 13.5L10.3 13.3L10.2 13.0L10.2 12.7L10.4 12.1L10.9 11.9L16.6 11.9L17.1 12.1L17.3 12.7L17.2 13.2Z"],
    "Homelab Help": ["#ff9f0a", "M5.1 4.9L6.5 3.8L8.2 2.9L10.1 2.3L12 2.2L13.9 2.3L15.8 2.9L17.5 3.8L19 5.0L20.2 6.5L21.1 8.2L21.7 10.1L21.8 12.0L21.7 13.9L21.1 15.8L20.2 17.5L19 19.0L17.5 20.2L15.8 21.1L13.9 21.7L12 21.8L10.1 21.7L8.2 21.1L6.5 20.2L5 19.0L3.8 17.5L2.9 15.8L2.3 13.9L2.2 12.0L2.3 10.1L2.9 8.2L3.8 6.5Z M9.3 10.4L9 10.9L8.9 11.5L8.9 12.2L8.9 12.8L9.2 13.3L9.5 13.9L9.9 14.4L10.9 15.0L11.5 15.1L12.2 15.1L12.8 15.1L13.3 14.8L13.9 14.5L14.4 14.1L15 13.1L15.1 12.5L15.1 11.8L15.1 11.2L14.8 10.7L14.5 10.1L14.1 9.6L13.1 9.0L12.5 8.9L11.8 8.9L11.2 8.9L10.7 9.2L10.1 9.5Z M6.9 5.7L9.2 8.0L10.6 7.4L12 7.2L13.4 7.4L14.8 8.0L17.1 5.7L15.8 4.8L14.7 4.3L13.6 4.0L12 3.9L10.8 3.9L9.3 4.3L8.2 4.8Z M18.3 6.9L16 9.2L16.6 10.6L16.8 12.0L16.6 13.4L16 14.8L18.3 17.1L19.2 15.8L19.7 14.7L20 13.6L20.1 12.0L20 10.4L19.7 9.3L19.2 8.2Z M17.1 18.3L14.8 16.0L13.4 16.6L12 16.8L10.6 16.6L9.2 16.0L6.9 18.3L8.2 19.2L9.3 19.7L10.4 20.0L12 20.1L13.2 20.1L14.4 19.8L15.5 19.4Z M5.7 17.1L8 14.8L7.4 13.4L7.2 12.0L7.4 10.6L8 9.2L5.7 6.9L4.8 8.2L4.3 9.3L3.9 10.8L3.9 12.0L3.9 13.2L4.3 14.7L4.8 15.8Z"],
    "Tools": ["#bf5af2", "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z", "line"],  // Lucide wrench (ISC), drawn as a stroke
    "Reference": ["#ffd60a", "M8.8 3.7L12 5.1L15.4 3.7L21 3.6L21.3 3.7L21.7 4.0L21.9 4.5L21.9 18.5L21.7 18.9L21.5 19.2L21 19.4L15.7 19.4L12.4 21.2L12 21.4L11.6 21.2L8.3 19.4L2.9 19.3L2.6 19.2L2.3 19.0L2.1 18.5L2.1 4.5L2.2 4.2L2.5 3.8L2.9 3.7Z M8.9 17.8L11.2 19.0L11.2 6.6L8.3 5.3L3.9 5.3L3.9 17.6L8.5 17.6Z M20.1 17.6L20.1 5.3L15.7 5.3L12.8 6.6L12.8 19.0L15.3 17.7Z"],
    "Work & Admin": ["#30d158", "M15.8 5.0L15.8 6.7L18.8 6.7L19.7 6.9L20.3 7.2L20.9 7.7L21.4 8.4L21.7 9.0L21.9 10.0L21.8 17.8L21.6 18.7L21.1 19.7L20.4 20.3L19.8 20.6L19.2 20.8L18.5 20.9L5.2 20.8L4.2 20.6L3.3 20.1L2.7 19.4L2.4 18.8L2.2 18.2L2.2 17.5L2.2 9.7L2.4 8.7L2.9 7.8L3.9 7.1L4.8 6.7L8.2 6.7L8.2 4.8L8.5 4.3L8.8 4.2L15.1 4.2L15.4 4.3L15.7 4.5Z M14.2 6.7L14.2 5.8L9.8 5.8L9.8 6.7Z M12.8 11.7L20.1 11.7L20.1 9.5L19.9 9.1L19.5 8.7L19.1 8.5L18.7 8.4L5.5 8.3L5 8.4L4.5 8.7L4.1 9.1L3.9 9.7L3.9 11.7L11.2 11.7L11.2 10.9L11.3 10.6L11.6 10.3L12 10.2L12.5 10.3L12.7 10.6L12.8 10.9Z M11.2 13.3L3.9 13.3L3.9 17.7L4.1 18.4L4.7 19.0L5.3 19.1L18.5 19.1L19.3 19.0L19.7 18.7L20 18.3L20.1 17.5L20.1 13.3L12.8 13.3L12.8 14.1L12.7 14.4L12.5 14.7L12 14.8L11.6 14.7L11.3 14.4L11.2 14.1Z"],
    "Social & Media": ["#ff375f", "M9.1 10.3L9.1 10.7L8.9 11.1L8.6 11.4L8.2 11.6L7.8 11.6L7.4 11.4L7.1 11.1L6.9 10.7L6.9 10.3L7.1 9.9L7.4 9.6L7.8 9.4L8.2 9.4L8.6 9.6L8.9 9.9Z M13.1 10.3L13.1 10.7L12.9 11.1L12.6 11.4L12.2 11.6L11.8 11.6L11.4 11.4L11.1 11.1L10.9 10.7L10.9 10.3L11.1 9.9L11.4 9.6L11.8 9.4L12.2 9.4L12.6 9.6L12.9 9.9Z M17.1 10.3L17.1 10.7L16.9 11.1L16.6 11.4L16.2 11.6L15.8 11.6L15.4 11.4L15.1 11.1L14.9 10.7L14.9 10.3L15.1 9.9L15.4 9.6L15.8 9.4L16.2 9.4L16.6 9.6L16.9 9.9Z M2.3 6.0L4.9 3.4L5.3 3.2L18.5 3.2L18.8 3.2L21.6 5.9L21.8 6.3L21.9 14.5L21.8 14.8L21.6 15.1L18.8 17.8L18.5 17.9L10.3 17.9L6 21.2L5.6 21.3L5.1 21.3L4.8 20.9L4.7 20.5L5 17.7L2.4 15.1L2.2 14.7L2.1 6.5Z M20.1 6.9L18.1 4.8L5.9 4.8L3.9 6.9L3.9 14.1L5.9 16.1L6.3 16.2L6.7 16.5L6.8 17.0L6.6 18.5L9.5 16.3L9.8 16.2L18.1 16.1L20.1 14.1Z"],
    "Shopping": ["#ff6b3d", "M16.3 7.2L19.2 7.2L19.5 7.3L19.8 7.8L20.8 20.9L20.8 21.3L20.7 21.5L20.3 21.8L20 21.9L4 21.9L3.5 21.7L3.2 21.3L3.2 20.9L4.2 7.9L4.3 7.5L4.6 7.3L4.9 7.2L7.7 7.2L8 6.4L8.3 5.8L8.6 5.3L9.3 4.6L10.4 4.0L11.4 3.7L11.9 3.7L13.2 3.8L14.1 4.2L14.7 4.6L15.4 5.3L15.7 5.8Z M9.5 7.2L14.5 7.2L14.1 6.4L13.6 5.9L12.7 5.4L12 5.4L11.3 5.4L10.4 5.9L9.9 6.4Z M18.2 8.8L5.8 8.8L4.9 20.1L19.1 20.1Z"],
    "3D Printing": ["#5e5ce6", "M20.8 7.5L20.9 16.5L20.7 17.0L20.4 17.2L12.4 21.7L12 21.9L11.6 21.7L3.6 17.2L3.2 16.9L3.1 16.5L3.1 7.5L3.3 7.1L3.6 6.8L11.6 2.3L12 2.1L12.4 2.3L20.4 6.8L20.7 7.1Z M19.1 9.0L12.8 12.5L12.8 19.5L19.1 16.0Z M12 11.0L18.3 7.5L12 4.0L5.7 7.5Z M11.2 12.5L4.8 9.0L4.8 16.0L11.2 19.5Z"]
  };
  // Homepage icon values: a full URL, a /images path, "si-<slug>" (Simple Icons, drawn black: inverted by the CSS)
  // or a dashboard-icons file name
  function iconSrc(icon) {
    const i = String(icon || "");
    if (/^(https?:)?\/\//.test(i) || i.startsWith("/")) return i;
    if (i.startsWith("si-")) return "https://cdn.jsdelivr.net/npm/simple-icons@13/icons/" + i.slice(3) + ".svg";
    if (i.startsWith("mdi-")) return "https://cdn.jsdelivr.net/npm/@mdi/svg@7/svg/" + i.slice(4) + ".svg";
    return i ? "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/png/" + i.replace(/\.(png|svg|webp)$/, "") + ".png" : ICON_URL("homepage");
  }
  function iconImg(icon) {
    const img = document.createElement("img");
    img.alt = "";
    img.src = iconSrc(icon);
    if (/^(si|mdi)-/.test(String(icon || ""))) img.className = "hp-mono";
    img.onerror = () => { img.onerror = null; img.src = ICON_URL("homepage"); img.className = ""; };
    return img;
  }
  function closeStack() {
    const s = document.getElementById("hp-stack");
    if (!s) return;
    s.dataset.out = "1";
    setTimeout(() => s.remove(), 220);
    document.querySelectorAll(".hp-dock-item[data-open]").forEach((b) => delete b.dataset.open);
  }
  function openStack(btn, name, links) {
    const was = btn.dataset.open;
    closeStack();
    if (was) return;  // a second click on the same Stack closes it, as on the Mac
    btn.dataset.open = "1";
    const s = document.createElement("div");
    s.id = "hp-stack";
    s.setAttribute("role", "dialog");
    s.setAttribute("aria-label", name);
    s.innerHTML = '<div class="hp-stack-title"></div><div class="hp-stack-grid"></div>';
    s.querySelector(".hp-stack-title").textContent = name;
    const grid = s.querySelector(".hp-stack-grid");
    grid.style.setProperty("--cols", Math.min(4, Math.max(3, Math.ceil(Math.sqrt(links.length)))));
    links.forEach((l) => {
      const a = document.createElement("a");
      a.className = "hp-stack-link"; a.href = l.href; a.target = "_blank"; a.rel = "noreferrer";
      a.title = l.description || l.name;
      const plate = document.createElement("span");
      plate.className = "hp-stack-icon";
      plate.appendChild(iconImg(l.icon));
      const label = document.createElement("span");
      label.className = "hp-stack-name"; label.textContent = l.name;
      a.append(plate, label);
      a.addEventListener("click", () => setTimeout(closeStack, 120));
      grid.appendChild(a);
    });
    document.body.appendChild(s);
    // centred over its Dock icon, kept on screen
    const r = btn.getBoundingClientRect(), w = s.offsetWidth;
    s.style.left = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + "px";
    s.style.setProperty("--arrow", (r.left + r.width / 2 - parseFloat(s.style.left)) + "px");
  }
  function dock() {
    if (PARAMS.get("dock") === "0" || PHONE.matches || document.getElementById("hp-dock")) return;
    root.dataset.dock = "1";
    const bar = document.createElement("nav");
    bar.id = "hp-dock";
    bar.setAttribute("aria-label", "Dock");
    bar.insertAdjacentHTML("afterbegin", '<span class="hp-dock-bg" aria-hidden="true"></span>');
    // each item: a DOCK_SIZE slot holding the icon layer (drawn at 1.5 x, scaled) and its label
    const item = (label, tag) => {
      const el = document.createElement(tag);
      el.className = "hp-dock-item";
      el.setAttribute("aria-label", label);
      el.insertAdjacentHTML("beforeend", '<span class="hp-dock-icon"></span><span class="hp-dock-label"></span>');
      el.querySelector(".hp-dock-label").textContent = label;
      return el;
    };
    DOCK.forEach((d) => {
      if (!d) { bar.insertAdjacentHTML("beforeend", '<span class="hp-dock-sep"></span>'); return; }
      const a = item(d[0], "a");
      a.href = d[1]; a.target = "_blank"; a.rel = "noreferrer";
      const img = document.createElement("img"); img.alt = ""; img.src = iconSrc(d[2]);
      if (d[2].includes("/icons/colour/")) a.classList.add("hp-chip");
      a.querySelector(".hp-dock-icon").appendChild(img);
      a.addEventListener("click", () => { delete a.dataset.bounce; void a.offsetWidth; a.dataset.bounce = "1"; });
      a.addEventListener("animationend", () => { delete a.dataset.bounce; });
      bar.appendChild(a);
    });
    // magnification: each icon grows with closeness to the pointer (up to 1.5x within 140 px) and its neighbours
    // move aside to make room, as on the Mac. Only transforms change (see the CSS), positions are measured once
    // when the pointer comes in, and the work is done at most once per screen frame
    let rest = null, barLeft = 0, barWidth = 0, px = null, raf = 0;
    const measure = () => {
      rest = [...bar.children].filter((k) => k.matches(".hp-dock-item, .hp-dock-sep")).map((k) => ({
        el: k, icon: k.querySelector(".hp-dock-icon"), label: k.querySelector(".hp-dock-label"),
        c: k.offsetLeft + k.offsetWidth / 2,
      }));
      barLeft = bar.getBoundingClientRect().left; barWidth = bar.offsetWidth;
    };
    // transforms are written straight onto the moving parts (no CSS variables: a variable change restyles the
    // whole icon), and only when they changed, so a frame usually touches just the icons near the pointer
    const put = (el, v) => { if (el && el.__t !== v) { el.__t = v; el.style.transform = v; } };
    // Two modes (user 15/10/2026). "full" is the default in every browser (user: same Dock in Zen as in Chrome).
    // "lite" (?dock=lite), the lighter one for a browser that struggles, e.g. Firefox-based ones where blur is costly: kept as
    // cheap as possible: whole-pixel shifts and 0.005 scale steps (small pointer moves often change nothing), only the
    // two labels nearest the pointer moved (the others are invisible), the bar's stretch (which redoes its blur) in
    // 2 px steps, frames with the pointer under 1 px from the last skipped. "full": no rounding, every label follows,
    // and the icons ease into place (data-full in the CSS) like the first Dock
    const FULL = PARAMS.get("dock") !== "lite";
    // the bar stretches with the icons in every browser (16/10/2026, user: back to the stretching bar after trying a
    // fixed one in Zen); ?dockbar=fixed keeps it at its width, for a browser where the stretch is slow
    const STRETCH = PARAMS.get("dockbar") !== "fixed";
    if (PARAMS.get("dockbar") === "none") bar.dataset.nobar = "1";  // preview: icons with no frosted bar behind them
    if (FULL) bar.dataset.full = "1";
    let lastPx = null, shown = [];
    const frame = () => {
      raf = 0;
      if (px === null || !rest) return;
      if (!FULL && lastPx !== null && Math.abs(px - lastPx) < 1) return;
      lastPx = px;
      const reach = 140 * DOCK_SIZE / 52;  // how far magnification spreads, in step with the icon size
      const extra = rest.map((r) => (r.icon ? DOCK_SIZE * 0.5 * Math.max(0, 1 - Math.abs(px - r.c) / reach) : 0));  // up to 1.5 x
      const total = extra.reduce((a, b) => a + b, 0);
      let before = 0;
      rest.forEach((r, i) => {
        const raw = before + extra[i] / 2 - total / 2;
        const dx = FULL ? Math.round(raw * 10) / 10 : Math.round(raw);
        before += extra[i];
        if (!r.icon) { put(r.el, "translateX(" + dx + "px)"); return; }
        const sc = FULL ? 1 + extra[i] / DOCK_SIZE : Math.round((1 + extra[i] / DOCK_SIZE) * 200) / 200;
        put(r.icon, "translateX(" + dx + "px) scale(" + (sc * 0.6667).toFixed(4) + ")");
        r.dx = dx; r.sc = sc; r.ex = extra[i];
      });
      // labels: in lite only the two icons nearest the pointer (the one under it shows its label; two covers the
      // moment the pointer sits between them); labels that drop out go back to their resting place
      const near = rest.filter((r) => r.icon && r.ex > 0).sort((x, y) => y.ex - x.ex).slice(0, FULL ? 99 : 2);
      shown.forEach((r) => { if (!near.includes(r)) put(r.label, ""); });
      near.forEach((r) => put(r.label, "translateX(calc(-50% + " + r.dx + "px)) translateY(" + (-DOCK_SIZE * (r.sc - 1)).toFixed(1) + "px)"));
      shown = near;
      if (STRETCH) {
        const bw = FULL ? total : Math.round(total / 2) * 2;
        put(bar.querySelector(".hp-dock-bg"), bw ? "scaleX(" + ((barWidth + bw) / barWidth).toFixed(4) + ")" : "");
      }
    };
    bar.addEventListener("mouseenter", () => { measure(); bar.dataset.mag = "1"; });
    bar.addEventListener("mousemove", (e) => {
      if (!rest) { measure(); bar.dataset.mag = "1"; }
      px = e.clientX - barLeft;
      if (!raf) raf = requestAnimationFrame(frame);
    });
    bar.addEventListener("mouseleave", () => {
      px = null; lastPx = null; shown = []; delete bar.dataset.mag;  // transitions back on: everything eases back to rest
      [...bar.querySelectorAll(".hp-dock-icon, .hp-dock-label, .hp-dock-sep, .hp-dock-bg")].forEach((el) => { el.__t = ""; el.style.transform = ""; });
      rest = null;
    });
    document.body.appendChild(bar);
    // Stacks: iOS-folder icons (the group's first four links in a 2 x 2 grid)
    fetch("/api/services").then((r) => r.json()).then((groups) => {
      bar.insertAdjacentHTML("beforeend", '<span class="hp-dock-sep"></span>');
      STACKS.forEach((name) => {
        const g = groups.find((x) => x.name === name);
        const links = ((g && g.services) || []).filter((l) => l.href);
        if (!links.length) return;
        const b = item(name, "button");
        b.type = "button";
        b.classList.add("hp-dock-stack");
        const look = STACK_LOOK[name];
        if (look) {
          b.classList.add("hp-chip");
          b.querySelector(".hp-dock-icon").insertAdjacentHTML("beforeend", '<span class="hp-dock-sym' + (look[2] ? " " + look[2] : "") + '" style="--c:' + look[0] +
            '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + look[1] + '"/></svg></span><span class="hp-dock-count">' + links.length + "</span>");
        } else {
          const mini = document.createElement("span");
          mini.className = "hp-dock-folder";
          links.slice(0, 4).forEach((l) => mini.appendChild(iconImg(l.icon)));
          b.querySelector(".hp-dock-icon").appendChild(mini);
        }
        b.addEventListener("click", (e) => { e.stopPropagation(); openStack(b, name, links); });
        bar.appendChild(b);
      });
    }).catch(() => {});
    document.addEventListener("click", (e) => { if (!e.target.closest("#hp-stack")) closeStack(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeStack(); });
  }

  /* ---------- room for the Dock (15/10/2026): only a tab that scrolls anyway gets 100 px under its last row, so the
     Dock never covers it; a tab that fits the screen (Home) gets none, or it would scroll just for that room ---------- */
  function dockRoom() {
    const iw = document.getElementById("inner_wrapper");
    if (!iw || !root.dataset.dock) return;
    const has = !!root.dataset.dockroom;
    const room = DOCK_SIZE + 54;  // as in the CSS
    const need = iw.scrollHeight - (has ? room : 0) > iw.clientHeight + 1;  // the content's own height, without the room
    // (on a tab that fits, the column's min-height keeps it at exactly the screen height, so no room is added)
    if (need !== has) { if (need) root.dataset.dockroom = "1"; else delete root.dataset.dockroom; }
  }

  /* ---------- sliding tab pill (15/10/2026, Apple touches): the grey "open tab" pill slides to the next tab with a
     spring, like an iOS / macOS segmented control, instead of jumping. One extra element at the end of the tab list;
     made again if Homepage ever redraws the list. Desktop only (phones have no tab bar) ---------- */
  let pillTarget = null, pillUntil = 0;  // the tab just pressed: Homepage marks it selected a moment later
  function tabPill(target) {
    const bar = document.getElementById("myTab");
    if (target) { pillTarget = target; pillUntil = Date.now() + 1000; }
    const selected = bar && bar.querySelector('[role="tab"][aria-selected="true"]');
    if (selected === pillTarget) pillUntil = 0;
    const on = (Date.now() < pillUntil && pillTarget && pillTarget.isConnected) ? pillTarget : selected;
    if (!bar || !on || PHONE.matches) return;
    let pill = document.getElementById("hp-tab-pill");
    if (!pill) {
      pill = document.createElement("span");
      pill.id = "hp-tab-pill";
      pill.setAttribute("aria-hidden", "true");
      bar.appendChild(pill);
    }
    // measured on screen, relative to the bar's padding box (the pill's containing block); not offsetLeft, which
    // would be relative to whatever list item happens to be positioned
    const br = bar.getBoundingClientRect(), r = on.getBoundingClientRect();
    const x = Math.round(r.left - br.left - bar.clientLeft), y = Math.round(r.top - br.top - bar.clientTop);
    const w = Math.round(r.width), h = Math.round(r.height);
    if (!w) return;
    const val = x + "," + y + "," + w + "," + h;
    if (pill.dataset.at === val) return;
    pill.dataset.at = val;
    const moved = pill.style.transform && pill.style.transform !== "translateX(" + x + "px)";
    pill.style.width = w + "px"; pill.style.height = h + "px"; pill.style.top = y + "px";
    pill.style.transform = "translateX(" + x + "px)";
    if (moved) {  // the Liquid Glass stretch while it slides
      pill.classList.remove("hp-moving"); void pill.offsetWidth; pill.classList.add("hp-moving");
    }
    if (!root.dataset.pill) requestAnimationFrame(() => requestAnimationFrame(() => { root.dataset.pill = "1"; }));  // no slide on first paint
  }

  /* ---------- Live Activities (16/10/2026, desktop; ?live=0 hides them, ?live=demo shows sample data): glass boxes in the
     top bar just before the weather, there only while something is happening (two lines, the main part over the
     detail: custom.css). Built to grow: each source below reads its data (through Homepage's own proxy, so no keys reach
     the page; ESPN's public scoreboard directly) and returns items; add a source by adding a block to LIVE_SOURCES.
     Items are sorted by PRIORITY (problems first), at most LIVE_MAX show and the rest fold into a "+N" item; hover shows
     details ---------- */
  const LIVE = PARAMS.get("live") !== "0" && !PHONE.matches;  // desktop only (phones hide the menu bar's right side)
  const LIVE_DEMO = PARAMS.get("live") === "demo";
  const LIVE_MAX = 6;
  // the football team followed in the menu bar: ESPN's abbreviation and display name, and the ESPN competitions to
  // look in (league codes from site.api.espn.com/apis/site/v2/sports/soccer/<code>/scoreboard)
  const LIVE_TEAM = { abbr: "CHE", name: "Chelsea", leagues: ["eng.1", "uefa.champions", "uefa.europa", "uefa.europa.conf", "eng.fa", "eng.league_cup"] };
  const MDI = (name) => "https://cdn.jsdelivr.net/npm/@mdi/svg@7/svg/" + name + ".svg";
  // lower = further left; within a group the order of the sources
  const PRIORITY = { down: 0, warn: 1, sport: 2, soon: 3, day: 4, home: 5, media: 6, download: 7 };
  let liveItems = [], liveTick = 0, liveCache = {};
  const proxy = (q) => fetch("/api/services/proxy?" + q, { cache: "no-store" }).then((r) => r.json()).catch(() => null);
  const haRows = (i) => proxy("group=Infrastructure&service=Home%20Assistant&index=" + i).then((d) => (Array.isArray(d) ? d : []));
  function shortTime(min) {  // the Homepage standard: "42 min", "1 hr 5 min"
    if (!(min >= 0)) return "";
    if (min < 60) return Math.max(1, Math.round(min)) + " min";
    const h = Math.floor(min / 60), m = Math.round(min % 60);
    return h + " hr" + (m ? " " + m + " min" : "");
  }
  const hhmm = (d) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const pill = (o) => Object.assign({ tone: "", mono: false, pct: 0, tip: "" }, o);
  // a club badge from ESPN: its version for dark backgrounds (white where the crest is dark, e.g. Spurs), resized to
  // 64 px by ESPN's image server; setBadge falls back to the normal badge for clubs without one (e.g. Coventry)
  const espnBadge = (u) => String(u || "").replace(/^https:\/\/a\.espncdn\.com\/i\/teamlogos\/soccer\/500\/(.+\.png)$/, "https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500-dark/$1&h=64&w=64");
  function setBadge(el, u) {
    if (!/\/500-dark\//.test(u)) { el.style.backgroundImage = 'url("' + u + '")'; return; }
    const im = new Image();
    im.onload = () => { el.style.backgroundImage = 'url("' + u + '")'; };
    im.onerror = () => { el.style.backgroundImage = 'url("' + u.replace("/500-dark/", "/500/") + '")'; };
    im.src = u;
  }

  // Each source: { every: seconds between reads, read: () => Promise of items }. Results are cached between reads.
  const LIVE_SOURCES = {
    // Home Assistant (hidden widgets 3-6 on the Home Assistant card): doors, blinds, washer, vacuum, Spotify, calendars
    home: { every: 15, read: () => Promise.all([3, 4, 5, 6].map(haRows)).then((ws) => {
      const rows = [].concat(...ws), v = (l) => String((rows.find((x) => x.label === l) || {}).value || "").trim();
      const out = [];
      if (/^on$/i.test(v("Front Door"))) out.push(pill({ group: "warn", icon: MDI("door-open"), mono: true, tone: "warn", text: "Front Door Open", tip: "The front door is open" }));
      if (/^on$/i.test(v("Gate"))) out.push(pill({ group: "warn", icon: MDI("gate-open"), mono: true, tone: "warn", text: "Gate Unlocked", tip: "The gate lock reports unlocked" }));
      // the one place for open-door warnings (16/10/2026: the HA panel now shows only a count), so the store room too
      if (/^on$/i.test(v("Store Room"))) out.push(pill({ group: "warn", icon: MDI("door-open"), mono: true, tone: "warn", text: "Store Room Open", tip: "The store room door is open" }));
      if (/^(open|opening)$/i.test(v("Blinds")) && /below/i.test(v("Sun"))) out.push(pill({ group: "warn", icon: MDI("blinds-open"), mono: true, tone: "warn", text: "Blinds Open", tip: "The blinds are still open after dark" }));
      // the washer's stage only: it never reports its time left, and guessed times were often an hour out (user 16/10/2026)
      const ws_ = v("Washer Status");
      if (ws_ && !/^(not run|unknown|unavailable)$/i.test(ws_)) {
        const done = /completed/i.test(ws_), first = ws_.split(" ")[0];
        const stage = { Rinse: "Rinsing", Waiting: "Fluffing", Blowing: "Fluffing" }[first] || first;
        out.push(pill({ group: "home", icon: MDI(/dry/i.test(ws_) ? "tumble-dryer" : "washing-machine"), mono: true, tone: done ? "good" : "",
          text: done ? "Washer Done" : "Washer · " + stage, tip: "Washer: " + ws_ }));
      }
      const vac = v("Vacuum"), vp = parseFloat(v("Vacuum Progress"));
      if (/^(cleaning|returning)$/i.test(vac)) out.push(pill({ group: "home", icon: MDI("robot-vacuum"), mono: true, pct: /cleaning/i.test(vac) ? vp : 0,
        text: /returning/i.test(vac) ? "Vacuum Returning" : "Vacuum" + (vp > 0 ? " · " + Math.round(vp) + "%" : ""), tip: "Vacuum: " + vac + (vp > 0 ? ", " + Math.round(vp) + "% done" : "") }));
      // every reading labelled "Spotify <name>" (one per account in services.yaml); the name shows on hover
      rows.filter((x) => /^Spotify /.test(x.label || "")).forEach((x) => {
        const who = x.label.slice(8), [st, title, artist] = String(x.value || "").trim().split("|");
        const art = artist && !/^\{/.test(artist) ? artist : "";
        if (/^playing$/i.test(st) && title && !/^\{/.test(title)) out.push(pill({ group: "media", icon: ICON_URL("spotify"), text: title + (art ? " · " + art : ""), tip: who + " · " + title + (art ? " · " + art : "") }));
      });
      // calendar: an event starting within 30 minutes
      [["Work Next", "calendar-clock"], ["Family Next", "calendar-heart"]].forEach(([l, ic]) => {
        const [msg, start] = v(l).split("|");
        const t = start ? Date.parse(start.replace(" ", "T")) : NaN, mins = (t - Date.now()) / 60000;
        if (msg && !/^\{/.test(msg) && mins > 0 && mins <= 30) out.push(pill({ group: "soon", icon: MDI(ic), mono: true, text: msg + " · in " + shortTime(mins), tip: msg + " at " + hhmm(new Date(t)) }));
      });
      const [bOn, bMsg] = v("Birthday").split("|"), [hOn, hMsg] = v("Holiday").split("|");
      if (/^on$/i.test(bOn) && bMsg) out.push(pill({ group: "day", icon: MDI("cake-variant"), mono: true, tone: "good", text: bMsg, tip: "Today: " + bMsg }));
      if (/^on$/i.test(hOn) && hMsg) out.push(pill({ group: "day", icon: MDI("party-popper"), mono: true, tone: "good", text: hMsg, tip: "Public holiday: " + hMsg }));
      return out;
    }) },
    // problems: services down (Gatus), scheduled jobs late or down (Healthchecks: the hidden third widget on the Gatus
    // card; down = failed or never ran; 20/10/2026), containers and stacks not running or unhealthy, by name and with their state
    // (Komodo: the hidden third and fourth widgets on its tile list every stack and container; the summary's counts
    // catch anything the list misses), a drive failing (Scrutiny)
    problems: { every: 30, read: () => Promise.all([
      proxy("group=Infrastructure&service=Gatus&index=0&endpoint=status"),
      proxy("group=Infrastructure&service=Komodo&index=0&endpoint=containers"),
      proxy("group=Infrastructure&service=Komodo&index=2"),
      proxy("group=Infrastructure&service=Scrutiny&index=1"),
      proxy("group=Infrastructure&service=Komodo&index=3"),
      proxy("group=Infrastructure&service=Gatus&index=2"),
    ]).then(([gatus, ct, stacks, scr, cons, hc]) => {
      const out = [];
      const down = (Array.isArray(gatus) ? gatus : []).filter((e) => { const r = (e.results || []).slice(-1)[0]; return r && r.success === false; }).map((e) => e.name);
      if (down.length) out.push(pill({ group: "down", icon: MDI("alert-circle"), mono: true, tone: "bad", text: down.length === 1 ? down[0] + " Down" : down.length + " Services Down", tip: "Down (Gatus): " + down.join(", ") }));
      const jobs = ((hc || {}).checks || []);
      [["down", "bad", "down", "Down", "failed or didn't run on time"], ["grace", "warn", "warn", "Late", "running late"]].forEach(([st, tone, group, word, why]) => {
        const names = jobs.filter((j) => j.status === st).map((j) => j.name);
        if (names.length) out.push(pill({ group, icon: MDI("clock-alert-outline"), mono: true, tone, text: names.length === 1 ? names[0] + " " + word : names.length + " Jobs " + word,
          tip: "Healthchecks, " + why + ": " + names.join(", ") }));
      });
      // the word for a state: "Down" for stopped/exited/dead, otherwise the state itself ("Unhealthy", "Restarting")
      const word = (st) => (/^(down|stopped|exited|dead|created|removing)$/i.test(st) ? "Down" : st.charAt(0).toUpperCase() + st.slice(1).toLowerCase());
      const pretty = (n) => n.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      // containers: not running, or running but reporting "(unhealthy)"
      const badC = (Array.isArray(cons) ? cons : []).map((x) => ({ name: x.name || "", st: /unhealthy/i.test(x.status || "") ? "unhealthy" : x.state || "" }))
        .filter((x) => x.name && !/^running$/i.test(x.st));
      // stacks: anything but running or deploying
      const badS = (Array.isArray(stacks) ? stacks : []).filter((x) => x && x.info && !/^(running|deploying)$/i.test(x.info.state || "running"))
        .map((x) => ({ name: x.name, st: x.info.state }));
      const cCount = ct ? (ct.stopped || 0) + (ct.unhealthy || 0) : 0;
      if (badC.length) out.push(pill({ group: "down", icon: MDI("docker"), mono: true, tone: "bad",
        text: badC.length === 1 ? pretty(badC[0].name) + " " + word(badC[0].st) : badC.length + " Containers " + (badC.every((x) => /unhealthy/i.test(x.st)) ? "Unhealthy" : "Down"),
        tip: "Komodo: " + badC.map((x) => x.name + " " + word(x.st).toLowerCase()).join(", ") }));
      else if (cCount) out.push(pill({ group: "down", icon: MDI("docker"), mono: true, tone: "bad", text: cCount + (cCount === 1 ? " Container " : " Containers ") + ((ct.unhealthy || 0) && !(ct.stopped || 0) ? "Unhealthy" : "Down"),
        tip: "Komodo: " + ct.running + " of " + ct.total + " containers running, " + (ct.stopped || 0) + " stopped, " + (ct.unhealthy || 0) + " unhealthy" }));
      if (badS.length && !badC.length) out.push(pill({ group: "down", icon: MDI("layers-triple"), mono: true, tone: "bad",
        text: badS.length === 1 ? pretty(badS[0].name) + " Stack " + word(badS[0].st) : badS.length + " Stacks Down", tip: "Komodo stacks: " + badS.map((x) => x.name + " " + x.st).join(", ") }));
      const drives = Object.values(((scr || {}).data || {}).summary || {}).filter((x) => !(x.device || {}).archived && ((x.device || {}).device_status || 0) !== 0);
      if (drives.length) out.push(pill({ group: "down", icon: MDI("harddisk"), mono: true, tone: "bad", text: drives.length === 1 ? "Drive Failing" : drives.length + " Drives Failing", tip: "Scrutiny: " + drives.map((x) => (x.device || {}).device_name || (x.device || {}).model_name || "drive").join(", ") }));
      return out;
    }) },
    // your team (LIVE_TEAM): kick-off countdown from 3 hours before, the live score and minute, full time for 4 hours
    // after (ESPN's public scoreboard, read directly; every competition in LIVE_TEAM.leagues)
    team: { every: 60, read: () => Promise.all(LIVE_TEAM.leagues.map((lg) =>
      fetch("https://site.api.espn.com/apis/site/v2/sports/soccer/" + lg + "/scoreboard", { cache: "no-store" }).then((r) => r.json()).catch(() => null))).then((boards) => {
      const out = [];
      boards.forEach((b) => ((b || {}).events || []).forEach((e) => {
        const c = (e.competitions || [])[0]; if (!c) return;
        const teams = c.competitors || [];
        if (!teams.some((t) => (t.team || {}).abbreviation === LIVE_TEAM.abbr || (t.team || {}).displayName === LIVE_TEAM.name)) return;
        const home = teams.find((t) => t.homeAway === "home") || teams[0], away = teams.find((t) => t.homeAway === "away") || teams[1];
        const ab = (t) => (t.team || {}).abbreviation || "", ko = Date.parse(e.date), now = Date.now(), state = ((c.status || {}).type || {}).state;
        const score = ab(home) + " " + (home.score || 0) + "–" + (away.score || 0) + " " + ab(away);
        // the two club badges either side of the text, home then away like the score (espnBadge; user 17/10/2026);
        // the football icon stays if a badge is missing
        const logo = (t) => espnBadge((t.team || {}).logo);
        const badges = logo(home) && logo(away) ? { icon: logo(home), mono: false, badge2: logo(away) } : {};
        const p = (o) => pill(Object.assign(o, badges));
        // the first line is always the score (or "EVE v CHE" before kick-off), centred between the badges; the match
        // state goes on the second line: the minute, Half-Time, Kick-Off time, Full-Time (user 17/10/2026)
        const st = ((c.status || {}).type || {}).name || "";
        const phase = { STATUS_HALFTIME: "Half-Time", STATUS_END_OF_REGULATION: "End of 90", STATUS_HALFTIME_ET: "Extra Time Half-Time", STATUS_SHOOTOUT: "Penalties" }[st];
        if (state === "in") out.push(p({ group: "sport", icon: MDI("soccer"), mono: true, tone: "live", text: score + " · " + (phase || (c.status || {}).displayClock || "Live"), tip: e.name + " · live" }));
        else if (state === "pre" && ko - now > 0 && ko - now <= 3 * 3600e3) out.push(p({ group: "sport", icon: MDI("soccer"), mono: true,
          text: ab(home) + " v " + ab(away) + " · Kick-Off " + (ko - now <= 3600e3 ? "in " + shortTime((ko - now) / 60000) : hhmm(new Date(ko))), tip: e.name + " · kick-off " + hhmm(new Date(ko)) }));
        else if (state === "post" && now - ko <= 4 * 3600e3) out.push(p({ group: "sport", icon: MDI("soccer"), mono: true, text: score + " · Full-Time", tip: e.name + " · full time" }));
      }));
      return out;
    }) },
    // media: Plex (Tautulli on the Home tab's Plex card), up to two streams; the second line ends with who is watching
    // (Tautulli's friendly name for the Plex user; user 17/10/2026)
    plex: { every: 15, read: () => proxy("group=Home&service=Plex%20Media%20Server&index=0&endpoint=get_activity").then((d) =>
      ((((d || {}).response || {}).data || {}).sessions || []).slice(0, 2).map((s) => {
        const ep = s.media_type === "episode" && s.parent_media_index ? " · S" + String(s.parent_media_index).padStart(2, "0") + "E" + String(s.media_index).padStart(2, "0") : "";
        const name = (s.grandparent_title || s.title || "Plex") + ep, who = s.friendly_name || s.user || "";
        return pill({ group: "media", icon: ICON_URL("plex"), text: (s.state === "paused" ? "❚❚ " : "") + name + (who ? " · " + who : ""), pct: +s.progress_percent || 0,
          tip: (s.full_title || name) + " · " + (s.state || "playing") + " · " + (s.progress_percent || 0) + "%" + (s.player ? " · " + s.player : "") });
      })) },
    // downloads: nzbfast (since 28/12/2026). SABnzbd needs its tile for this: with the tile back, add ["SABnzbd", ICON_URL("sabnzbd")]
    downloads: { every: 15, read: () => Promise.all([["nzbfast", "/images/icons/colour/nzbfast.svg"]].map(([name, icon]) => proxy("group=Media%20Acquisition&service=" + name + "&index=0&endpoint=queue").then((d) => {
      const q = (d || {}).queue;
      if (!q || !(q.slots || []).length || !/downloading/i.test(q.status || "")) return [];
      const mb = parseFloat(q.mb), mbleft = parseFloat(q.mbleft), pct = mb > 0 ? Math.round((1 - mbleft / mb) * 100) : 0;
      const tl = String(q.timeleft || "").split(":").map(Number), mins = tl.length === 3 ? tl[0] * 60 + tl[1] + tl[2] / 60 : NaN;
      return [pill({ group: "download", icon, text: "Downloading" + (mins >= 0 ? " · " + shortTime(mins) : ""), pct,
        tip: name + ": " + q.slots.length + (q.slots.length === 1 ? " download" : " downloads") + " · " + pct + "% · " + (q.speed || "") + "B/s" })];
    }))).then((all) => all.flat()) },
  };
  const LIVE_DEMO_ITEMS = [
    pill({ group: "down", icon: MDI("alert-circle"), mono: true, tone: "bad", text: "Immich Down", tip: "Down (Gatus): Immich" }),
    pill({ group: "down", icon: MDI("docker"), mono: true, tone: "bad", text: "Immich Server Unhealthy", tip: "Komodo: immich_server unhealthy" }),
    pill({ group: "warn", icon: MDI("door-open"), mono: true, tone: "warn", text: "Front Door Open", tip: "The front door is open" }),
    pill({ group: "sport", icon: "https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500-dark/368.png&h=64&w=64", badge2: "https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500-dark/363.png&h=64&w=64",
      tone: "live", text: "EVE 0–1 CHE · 63'", tip: "Chelsea at Everton · live" }),
    pill({ group: "soon", icon: MDI("calendar-clock"), mono: true, text: "Team Meeting · in 15 min", tip: "Team Meeting at 10:00" }),
    pill({ group: "home", icon: MDI("washing-machine"), mono: true, text: "Washer · Rinsing", tip: "Washer: Rinse" }),
    pill({ group: "media", icon: ICON_URL("plex"), text: "The Bear · S04E03 · Sam", pct: 38, tip: "The Bear - S04E03 · playing · 38%" }),
    pill({ group: "media", icon: ICON_URL("spotify"), text: "Please Please Please · Sabrina Carpenter", tip: "You · Please Please Please · Sabrina Carpenter" }),
    pill({ group: "download", icon: "/images/icons/colour/nzbfast.svg", text: "Downloading · 3 min", pct: 64, tip: "1 download · 64% · 48 MB/s" }),
  ];
  function livePoll() {
    if (!LIVE) return;
    if (LIVE_DEMO) { liveItems = LIVE_DEMO_ITEMS; liveRender(); return; }
    const due = Object.keys(LIVE_SOURCES).filter((k) => liveTick % (LIVE_SOURCES[k].every / 15) === 0);
    liveTick++;
    Promise.all(due.map((k) => LIVE_SOURCES[k].read().then((items) => { liveCache[k] = items; }).catch(() => {}))).then(() => {
      const all = [].concat(...Object.keys(LIVE_SOURCES).map((k) => liveCache[k] || []));
      all.sort((a, b) => (PRIORITY[a.group] ?? 9) - (PRIORITY[b.group] ?? 9));
      liveItems = all.length > LIVE_MAX ? all.slice(0, LIVE_MAX - 1).concat(pill({ group: "more", icon: MDI("dots-horizontal"), mono: true,
        text: "+" + (all.length - LIVE_MAX + 1), tip: all.slice(LIVE_MAX - 1).map((x) => x.text).join(" · ") })) : all;
      liveRender();
    });
  }
  function liveRender() {
    if (!LIVE) return;
    if (!root.dataset.live) root.dataset.live = "1";  // custom.css: the disks move beside the crest to make room
    const w = document.querySelector(".hp-weather");
    const anchor = w && (w.closest(".widget-container") || w);
    if (!anchor || !anchor.parentElement) return;
    let box = document.getElementById("hp-live");
    if (!box) { box = document.createElement("div"); box.id = "hp-live"; box.setAttribute("aria-label", "Live Activities"); }
    if (box.nextElementSibling !== anchor) anchor.parentElement.insertBefore(box, anchor);
    const sig = liveItems.map((it) => it.text + "|" + it.pct + "|" + it.tone).join(";");
    if (box.dataset.sig === sig) return;  // nothing changed since the last read
    box.dataset.sig = sig;
    box.textContent = "";
    liveItems.forEach((it) => {
      const el = document.createElement("div");
      el.className = "hp-live-pill" + (it.tone ? " hp-live-" + it.tone : "");
      el.title = it.tip;
      const icon = document.createElement("span");
      icon.className = "hp-live-icon" + (it.mono ? " hp-live-mono" : "");
      if (it.mono) icon.style.setProperty("--live-icon", 'url("' + it.icon + '")'); else setBadge(icon, it.icon);
      // two lines, like the drives beside them (17/10/2026): the main part over the detail, split at the first " · "
      // ("Washer · Cooling", "Song · Artist", "ARS v CHE · 2-1 · 67'"); a plain warning stays one line
      const text = document.createElement("span");
      text.className = "hp-live-text";
      const cut = it.text.indexOf(" · ");
      (cut > 0 ? [it.text.slice(0, cut), it.text.slice(cut + 3)] : [it.text]).forEach((part, i) => {
        const line = document.createElement("span");
        line.className = "hp-live-line hp-live-l" + (i + 1);
        const inner = document.createElement("span");
        inner.textContent = part;
        line.appendChild(inner);
        text.appendChild(line);
      });
      el.append(icon, text);
      if (it.badge2) {  // a match: the away club's badge after the text
        const b2 = document.createElement("span");
        b2.className = "hp-live-icon hp-live-badge";
        setBadge(b2, it.badge2);
        el.appendChild(b2);
      }
      if (it.pct > 0) {  // progress ring
        el.insertAdjacentHTML("beforeend", '<svg class="hp-live-ring" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"></circle><circle cx="10" cy="10" r="8" pathLength="100" style="stroke-dasharray:' + Math.min(100, it.pct) + ' 100"></circle></svg>');
      }
      box.appendChild(el);
    });
    // a line too long for its box glides back and forth continuously (custom.css .hp-live-glide), at an even reading
    // speed, instead of being cut off with "..."; each of the two lines on its own
    box.querySelectorAll(".hp-live-line").forEach((t) => {
      const over = t.firstChild.scrollWidth - t.clientWidth;
      if (over > 2) {
        t.classList.add("hp-live-glide");
        t.style.setProperty("--shift", -(over + Math.ceil(t.clientWidth * 0.15)) + "px");  // past the end by the fade (right 15%), so the last letter shows
        t.style.setProperty("--glide", Math.max(2, over / 30).toFixed(1) + "s");  // about 30 px a second
      }
    });
  }

  /* ---------- this gameweek's Premier League matches (18/10/2026, user: "a way to show all of this gameweek's EPL
     results"): a small "Gameweek 7" button in the empty top-left corner of the EPL table card (user: "tiny button
     top-left"; it sat in the menu bar for the first hour), or the match Live Activity, opens a floating panel with every match
     of the gameweek by day: badges, score or kick-off time, and the state (the minute, HT, FT). Fantasy Premier League
     says which gameweek is on and its match days (hidden widget 7 on the Home Assistant card); ESPN's scoreboard for
     each of those days gives the rest. LIVE_TEAM's match is highlighted. Click outside, the button again or Esc closes
     it; while open it refreshes every minute ---------- */
  let gwTimer = 0, gwNum = 0;
  // the button: Homepage's side, over the table (the table itself is a Home Assistant page in a frame), lined up with
  // the table's rows (15 px in) and centred on its column headings (measured 18/10/2026)
  function gwButton() {
    const f = document.querySelector("iframe.epl");
    if (!f || !f.offsetWidth || PHONE.matches) return;
    const card = f.closest(".service-card");
    let b = document.getElementById("hp-gw-btn");
    if (!b || b.parentElement !== card) {
      if (b) b.remove();
      b = document.createElement("button"); b.id = "hp-gw-btn"; b.type = "button";
      b.title = "Premier League: this gameweek's matches";
      b.innerHTML = '<span class="hp-gw-btn-icon"></span><span class="hp-gw-btn-text">' + (gwNum ? "Gameweek " + gwNum : "Gameweek") + "</span>";
      // the Premier League lion (simple-icons, one colour, drawn white like the other icons; user 18/10/2026)
      b.firstChild.style.setProperty("--live-icon", 'url("https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/premierleague.svg")');
      card.appendChild(b);
      if (!gwNum) proxy("group=Infrastructure&service=Home%20Assistant&index=7").then((st) => {
        gwNum = ((((st || {}).status || [])[0]) || {}).event || 0;
        const t = document.querySelector("#hp-gw-btn .hp-gw-btn-text");
        if (t && gwNum) t.textContent = "Gameweek " + gwNum;
      });
    }
    const fr = f.getBoundingClientRect(), cr = card.getBoundingClientRect();
    const left = Math.round(fr.left - cr.left + 15) + "px", top = Math.round(fr.top - cr.top + 14) + "px";
    if (b.style.left !== left) b.style.left = left;
    if (b.style.top !== top) b.style.top = top;
  }
  const gwDay = (d) => d.toLocaleDateString("en-GB", { weekday: "short" }) + " " + d.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit" });
  function gwLoad() {
    return proxy("group=Infrastructure&service=Home%20Assistant&index=7").then((st) => {
      const days = ((st || {}).status || []).map((x) => x.date).filter(Boolean), num = (((st || {}).status || [])[0] || {}).event;
      if (num) gwNum = num;
      if (!days.length) throw new Error("no gameweek");
      return Promise.all(days.map((d) => fetch("https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard?dates=" + d.replace(/-/g, ""), { cache: "no-store" })
        .then((r) => r.json()).catch(() => null))).then((boards) => {
        const seen = {}, games = [];
        boards.forEach((b) => ((b || {}).events || []).forEach((e) => { if (!seen[e.id]) { seen[e.id] = 1; games.push(e); } }));
        games.sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
        return { num, games };
      });
    });
  }
  function gwRender(panel, data) {
    const body = panel.querySelector(".hp-gw-body");
    if (!data) { body.innerHTML = '<div class="hp-gw-empty">Couldn\'t load the gameweek</div>'; return; }
    panel.querySelector(".hp-gw-title").textContent = data.num ? "Gameweek " + data.num : "This Gameweek";
    body.textContent = "";
    let lastDay = "";
    data.games.forEach((e) => {
      const c = (e.competitions || [])[0] || {}, teams = c.competitors || [];
      const home = teams.find((t) => t.homeAway === "home") || teams[0] || {}, away = teams.find((t) => t.homeAway === "away") || teams[1] || {};
      const ko = new Date(e.date), type = (c.status || {}).type || {}, state = type.state;
      const day = gwDay(ko);
      if (day !== lastDay) { lastDay = day; const h = document.createElement("div"); h.className = "hp-gw-day"; h.textContent = day; body.appendChild(h); }
      const row = document.createElement("div");
      const ours = [home, away].some((t) => (t.team || {}).abbreviation === LIVE_TEAM.abbr);
      row.className = "hp-gw-row" + (ours ? " hp-gw-ours" : "") + (state === "in" ? " hp-gw-live" : "");
      const cell = (cls, text) => { const x = document.createElement("span"); x.className = cls; if (text != null) x.textContent = text; return x; };
      const badge = (t) => { const x = cell("hp-gw-badge"), u = espnBadge((t.team || {}).logo); if (u) setBadge(x, u); return x; };
      const name = (t) => (t.team || {}).shortDisplayName || (t.team || {}).displayName || (t.team || {}).abbreviation || "";
      const mid = state === "pre" ? "v" : (home.score || 0) + "–" + (away.score || 0);
      const status = state === "pre" ? hhmm(ko) : type.name === "STATUS_HALFTIME" ? "HT" : state === "in" ? ((c.status || {}).displayClock || "Live") : (type.shortDetail || "FT");
      row.append(cell("hp-gw-home", name(home)), badge(home), cell("hp-gw-score" + (state === "pre" ? " hp-gw-v" : ""), mid), badge(away), cell("hp-gw-away", name(away)), cell("hp-gw-state", status));
      row.title = (e.name || "") + " · " + (type.description || "");
      body.appendChild(row);
    });
    if (!data.games.length) body.innerHTML = '<div class="hp-gw-empty">No matches found</div>';
  }
  function gwClose() {
    const panel = document.getElementById("hp-gw");
    clearInterval(gwTimer); gwTimer = 0;
    if (!panel) return;
    panel.dataset.out = "1";
    setTimeout(() => panel.remove(), 200);
  }
  function gwOpen(from) {
    const panel = document.createElement("div");
    panel.id = "hp-gw"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Premier League gameweek");
    panel.innerHTML = '<div class="hp-gw-head"><span class="hp-gw-league">Premier League</span><span class="hp-gw-title">Gameweek</span></div><div class="hp-gw-body"><div class="hp-gw-empty">Loading…</div></div>';
    document.body.appendChild(panel);
    // under what was clicked, kept on screen: from the table's button it drops down over the table, its left edge
    // just outside the button's; from the match box it is centred under the box
    const r = from.getBoundingClientRect(), onTable = from.id === "hp-gw-btn";
    panel.style.top = Math.round(r.bottom + (onTable ? 8 : 12)) + "px";
    const want = onTable ? r.left - 8 : r.left + r.width / 2 - panel.offsetWidth / 2;
    panel.style.left = Math.round(Math.max(12, Math.min(window.innerWidth - panel.offsetWidth - 12, want))) + "px";
    const load = () => gwLoad().then((d) => gwRender(panel, d)).catch(() => gwRender(panel, null));
    load();
    gwTimer = setInterval(() => { if (document.getElementById("hp-gw")) load(); }, 60000);
  }
  document.addEventListener("click", (ev) => {
    const open = document.getElementById("hp-gw"), from = ev.target.closest && ev.target.closest("#hp-gw-btn, .hp-live-pill:has(.hp-live-badge)");
    if (from) { if (open) gwClose(); else gwOpen(from); return; }
    if (open && !ev.target.closest("#hp-gw")) gwClose();
  });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && document.getElementById("hp-gw")) gwClose(); });
  // it is placed for where the button was, so scrolling the page or switching tabs closes it
  window.addEventListener("scroll", () => { if (document.getElementById("hp-gw")) gwClose(); }, { passive: true });
  document.addEventListener("click", (ev) => { if (ev.target.closest && ev.target.closest('#myTab [role="tab"]') && document.getElementById("hp-gw")) gwClose(); }, true);

  /* ---------- idle dimming for the OLED monitor (16/10/2026; on for everyone on desktop since the same day, after 10
     minutes; ?idle=<seconds> sets another time, e.g. ?idle=10 to try it, ?idle=0 switches it off):
     after that long without mouse, keyboard or touch, the page fades to near black with a dim clock that moves a
     little every minute (so nothing sits still on the panel), and the page's own animations pause. Any movement
     brings it straight back; that first click only wakes the page ---------- */
  const IDLE_S = PARAMS.has("idle") ? parseInt(PARAMS.get("idle"), 10) || 0 : 600;
  let idleTimer = 0, idleClock = 0;
  function idleTick() {
    const el = document.getElementById("hp-idle");
    if (!el) return;
    const now = new Date();
    el.querySelector(".hp-idle-time").textContent = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    el.querySelector(".hp-idle-date").textContent = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    // a small drift each minute: up to 6 % of the screen from the centre
    const k = Math.floor(now.getTime() / 60000);
    el.style.setProperty("--dx", ((k * 37) % 13 - 6) + "vw");
    el.style.setProperty("--dy", ((k * 53) % 13 - 6) + "vh");
  }
  function idleOn() {
    if (document.getElementById("hp-idle")) return;
    document.body.insertAdjacentHTML("beforeend", '<div id="hp-idle" aria-hidden="true"><div class="hp-idle-clock"><div class="hp-idle-time"></div><div class="hp-idle-date"></div></div></div>');
    idleTick();
    idleClock = setInterval(idleTick, 15000);
    requestAnimationFrame(() => { root.dataset.idle = "1"; });
  }
  function idleWake(e) {
    const el = document.getElementById("hp-idle");
    if (el) {
      if (e && (e.type === "pointerdown" || e.type === "click")) { e.preventDefault(); e.stopPropagation(); }  // the waking click does nothing else
      delete root.dataset.idle;
      clearInterval(idleClock);
      setTimeout(() => el.remove(), 400);
    }
    clearTimeout(idleTimer);
    if (IDLE_S > 0 && !PHONE.matches) idleTimer = setTimeout(idleOn, IDLE_S * 1000);
  }
  if (IDLE_S > 0) {
    ["pointermove", "pointerdown", "keydown", "wheel", "touchstart"].forEach((t) => document.addEventListener(t, idleWake, { capture: true, passive: t !== "pointerdown" }));
    idleWake();
  }

  /* ---------- run everything on load and whenever the page changes ---------- */
  function run() {
    tabs();
    sectionAccents();
    sortBookmarks();
    disks();
    plexDash();
    clock();
    weather();
    collapseReleases();
    dateLists();
    widgetLabels();
    currency();
    fitNames();
    glideValues();  // first, so the gliding figures are marked shrinkable before fitBlocks measures their rows
    fitBlocks();
    tcmNumbers();
    gotifyLatest();
    gotifyReceived();
    if (scrutinyDate === null) scrutinyPoll();  // first read as soon as the card exists, not up to a minute later (16/10/2026)
    scrutinyReading();
    technitiumCounts();
    runningOnly();
    glideValues();
    unifiFigures();
    statsSwitch();
    appsFold();
    dock();
    tabPill();
    dockRoom();
    trendDraw();
    liveRender();
    gwButton();
    rightBox();  // after the Live Activities, which move the weather
  }

  /* ---------- smooth loading (07/10/2026, Mac theme): a newly opened tab stays invisible while the
     taggers above rearrange it (bookmark order, figure fitting), then fades in once; embedded pages
     (HA, Glance) fade in after they have loaded instead of flashing their loading screens.
     Revert: delete this block, its two calls below and the "smooth loading" rules in custom.css ---------- */
  let settleQuiet = 0, settleCap = 0;
  function reveal() {
    clearTimeout(settleQuiet); clearTimeout(settleCap);
    delete root.dataset.settling;
  }
  function startSettling(cap) {
    root.dataset.settling = "1";
    clearTimeout(settleCap);
    settleCap = setTimeout(reveal, cap);  // never hidden longer than this
  }
  function settled() {  // called after each run: reveal once the page has been quiet for 250 ms
    if (!root.dataset.settling) return;
    clearTimeout(settleQuiet);
    settleQuiet = setTimeout(reveal, 100);  // 100 ms of quiet (was 250; user 15/10/2026: shorter fade-in)
  }
  function frames() {
    document.querySelectorAll("iframe:not([data-fade])").forEach((f) => {
      f.dataset.fade = "wait";
      f.addEventListener("load", () => setTimeout(() => { f.dataset.fade = "in"; }, 250), { once: true });
      setTimeout(() => { if (f.dataset.fade === "wait") f.dataset.fade = "in"; }, 3000);
    });
  }
  startSettling(800);  // first load: at most 0.8 s hidden (was 1.5 s)
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest('#myTab [role="tab"]');
    if (t && t.getAttribute("aria-selected") !== "true") startSettling(400);  // tab switch: at most 0.4 s (was 1 s)
  }, true);
  window.addEventListener("hashchange", () => startSettling(400));
  // the tab pill starts sliding on pointer-down, before Homepage redraws the new tab (that redraw would otherwise
  // hold the slide back until the page watcher runs)
  document.addEventListener("pointerdown", (e) => {
    const t = e.target.closest && e.target.closest('#myTab [role="tab"]');
    if (t && e.button === 0) tabPill(t);
  }, true);

  let pending = false;
  new MutationObserver(() => {
    frames();
    if (pending) return;
    pending = true;
    setTimeout(() => { pending = false; run(); settled(); }, 150);
  }).observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["aria-selected"] });

  sky();
  setInterval(sky, 300000);
  haWeatherPoll();
  setInterval(haWeatherPoll, 300000);
  if (PARAMS.get("mood")) { previewTick(); setInterval(previewTick, 1000); }
  gotifyPoll();
  setInterval(gotifyPoll, 15000);
  scrutinyPoll();
  unifiPoll();
  setInterval(unifiPoll, 60000);
  synoPoll();
  setInterval(synoPoll, 60000);
  trendPoll();
  setInterval(trendPoll, 600000);
  setInterval(scrutinyPoll, 60000);
  notesPoll();
  setInterval(notesPoll, 15000);
  livePoll();
  if (LIVE) setInterval(livePoll, 15000);
  // sample banners: a normal one and a priority 8 one that stays; ?note=hold keeps both on screen (for screenshots)
  if (/^(test|hold)$/.test(PARAMS.get("note") || "")) setTimeout(() => {
    const hold = PARAMS.get("note") === "hold";
    showNote({ appid: 5, priority: hold ? 8 : 5, title: "Episode Downloaded", message: "The Bear · S04E03 · WEB-DL 1080p" });
    setTimeout(() => showNote({ appid: 24, priority: 8, title: "Immich Is Down", message: "HTTP check failed 3 times in a row." }), 900);
  }, 1500);
  PHONE.addEventListener?.("change", run);
  window.addEventListener("resize", () => { tabPill(); dockRoom(); });
  window.addEventListener("load", run);
})();
