/* Forney tour chat — static FAQ + lead capture. No tunnel, no SMS, no builder registration. */
(function (root) {
  "use strict";

  var PHONE_DISPLAY = "(945) 403-4434";
  var PHONE_TEL = "tel:+19454034434";
  var BREVO_ACTION = "https://46051880.sibforms.com/serve/MUIFAIJI_PaA5beaUd3Qx8mRRsRWOlkjnGas_YjMtOWb-nbd3n7W2E2oJEqiyIL7NHfaSJWEr69pWoPN3k_Jqy32I3eOWDWt-F0AZDjPp4beoBSVtvvXBw5dEx7_mf_4HMPApHFUqAp38O3ssVxFdfL-QAGYz4On4HP-AVXUzX2GoUTnGlxvYO17uTgLspvujcum2Zsi6T9FPe9KuQ==";
  var CALL_LINE = "Travis will call you from " + PHONE_DISPLAY + ".";
  var AS_OF = "as of Nov 30, 2026; subject to change";

  var HOMES = {
    gracehill: {
      id: "gracehill",
      label: "1716 Gracehill Way",
      plan: "HistoryMaker Olive III",
      story: "single-story",
      lot: "Lot 2, Block 11",
      price: "$354,900",
      prior: "$378,291",
      beds: "4",
      baths: "3",
      sqft: "2,186",
      garage: "2-car",
      notes: "The kitchen, dining, and living areas open to one another. The primary bedroom has a private bathroom and a large walk-in closet. A flexible room can be used as a study or office. The builder lists a third-car garage as a plan option; this address is shown with a 2-car garage."
    },
    cidermill: {
      id: "cidermill",
      label: "1206 Cider Mill Lane",
      plan: "HistoryMaker Sequoia II",
      story: "two-story",
      lot: "Lot 36, Block 18",
      price: "$374,900",
      prior: "$403,939",
      beds: "4",
      baths: "3",
      sqft: "2,313",
      garage: "2-car",
      notes: "The living and dining areas open into the kitchen. The primary bedroom and a second bedroom are on the first floor. Upstairs there is a game room. The plan includes a covered patio, with an option to extend it, and an optional fireplace in the living room. This address is shown with a 2-car garage."
    }
  };

  var SHARED = {
    community: "Devonshire in Forney, Texas",
    ready: "2 homes ready now",
    hoa: "$780 per year (est.)",
    tax: "2.75% (est.)",
    mud: "Kaufman County MUD; district for this lot not confirmed (est.)",
    schools: "Forney ISD (est.)",
    lot: "about 50 ft wide, roughly 6,000 sq ft (est.)",
    model: "1712 Coachman Drive, Forney, TX 75126",
    hours: "Monday–Saturday, 10:00 a.m.–6:00 p.m.; Sunday, 12:00 p.m.–6:00 p.m., Central Time. Hours were published by HistoryMaker on Nov 30, 2026, and can change.",
    offer: "The builder’s published offer, as of Nov 30, 2026, includes up to $50,000 in flex cash plus a move-in package valued at $3,800. It is described as available on the purchase of select Century Communities homes in the Dallas Division for contracts signed on or between 11/1/26 and 12/16/26 that close on or before 12/31/26. Offers change often, apply to select homes, and may have conditions — including use of a builder-affiliated lender or title company. Not everyone qualifies. The full terms are in the footer of the tour page.",
    fee: "Travis Pugh, Broker represents you, the buyer. His fee is paid by the builder at closing, not by you. Builders and sellers cover broker fees under the builder’s broker cooperation program.",
    how: "Pick a home and a time. Travis registers you with the builder before your visit. You can tour with Travis, or on your own. Travis reviews the builder’s contract with you before you sign. If the builder’s sign-in sheet or website asks whether you have an agent, write “Travis Pugh, Broker.” A conversation or a booked showing does not make you a client. Nothing is booked until Travis confirms the time.",
    amenities: "HistoryMaker’s community page listed these amenities as of Nov 30, 2026: amenity center and clubhouse, resort-style pool, sports courts, dog park, event lawn, fishing ponds, and hike-and-bike trails. They are marked as estimates. Whether each is HOA-operated, and what access the dues cover, is not confirmed.",
    finishes: "Published as standard on HistoryMaker homes in Devonshire as of Nov 30, 2026 (confirm what is included at the address before you buy): granite kitchen countertops, a spacious pantry, Whirlpool kitchen appliances including an ENERGY STAR dishwasher, gas appliances, a Rheem high-efficiency tankless gas water heater, radiant barrier roof decking, energy-efficient construction standards, full-yard programmable irrigation with rain and freeze sensors, home technology options, and a builder warranty on a new home.",
    office: "209 S Shady Shores Dr, #300 PMB 106, Lake Dallas, TX 75065"
  };

  function homeBlurb(h) {
    return h.label + ", Forney, in " + SHARED.community + ", is listed as ready now. It is a " + h.story + " " + h.plan + " (" + h.lot + ") with " + h.beds + " bedrooms, " + h.baths + " bathrooms, about " + h.sqft + " square feet, and a " + h.garage + " garage. The listed price is " + h.price + ". The builder listed a prior price of " + h.prior + ". Price and availability " + AS_OF + ". " + h.notes;
  }

  function bothPrices() {
    return "Listed prices " + AS_OF + ": " + HOMES.gracehill.label + " is " + HOMES.gracehill.price + " (builder listed a prior price of " + HOMES.gracehill.prior + "). " + HOMES.cidermill.label + " is " + HOMES.cidermill.price + " (builder listed a prior price of " + HOMES.cidermill.prior + "). I don’t quote monthly payments, interest rates, or APRs. For current pricing, " + CALL_LINE;
  }

  var PAYMENT_RE = /\b(apr|interest rate|mortgage rate|monthly payment|payment[s]?|down payment|financing|qualify for a loan|what would (my|the) payment)\b/i;

  function matchFaq(text) {
    var q = String(text || "").toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim();
    if (!q) return null;

    if (PAYMENT_RE.test(q)) {
      return { id: "no_payments", text: "I don’t quote interest rates, APRs, or monthly payments. " + CALL_LINE + " He can walk through current incentives and what actually applies to you." };
    }

    if (/\b(historymaker\.com|builder('s)? site|official site|website link)\b/.test(q)) {
      return { id: "no_builder_url", text: "I don’t send builder website links. I can tell you what’s on Travis’s tour page, or help you request a tour. You can also call " + PHONE_DISPLAY + "." };
    }

    var aboutGrace = /\b(gracehill|1716|olive)\b/.test(q);
    var aboutCider = /\b(cider|1206|sequoia)\b/.test(q);

    if (/\b(phone|call you|your number|callback|contact number|how do i (call|reach))\b/.test(q)) {
      return { id: "phone", text: "You can call Travis at " + PHONE_DISPLAY + ". If you leave a question or a tour request here, he will call you from that same number." };
    }

    if (/\b(who pays|your fee|broker fee|do i pay|commission|how (are|is) (you|travis) paid|compensation)\b/.test(q)) {
      return { id: "fee", text: SHARED.fee };
    }

    if (/\b(how it works|how does it work|process|register|sign-?in|sign in|have an agent|representation)\b/.test(q)) {
      return { id: "how", text: SHARED.how + " To set a time, ask me to request a tour." };
    }

    if (/\b(hour|open|when can|model home|model|coachman|address of the (model|sales)|sales office)\b/.test(q)) {
      return { id: "hours", text: "The model home is at " + SHARED.model + ". Showing hours: " + SHARED.hours + " Register with Travis before your first visit so the builder recognizes him as your broker." };
    }

    if (/\b(hoa|dues|amenit|pool|clubhouse|dog park|trail|pond|court)\b/.test(q)) {
      var parts = [];
      if (/\b(hoa|dues)\b/.test(q)) parts.push("HOA dues are listed at " + SHARED.hoa + " " + AS_OF + ".");
      if (/\b(amenit|pool|clubhouse|dog park|trail|pond|court)\b/.test(q)) parts.push(SHARED.amenities);
      return { id: "hoa_am", text: parts.join(" ") };
    }

    if (/\b(school|isd|forney isd)\b/.test(q)) {
      return { id: "schools", text: "The school district is listed as " + SHARED.schools + " " + AS_OF + "." };
    }

    if (/\b(tax|mud|pid)\b/.test(q)) {
      return { id: "tax", text: "The property tax rate is listed at " + SHARED.tax + " " + AS_OF + ". PID / MUD: " + SHARED.mud + " Please confirm current amounts with Travis; I don’t calculate monthly payments." };
    }

    if (/\b(incentive|offer|flex cash|closing cost|move-in package|concession|buydown)\b/.test(q)) {
      return { id: "offer", text: SHARED.offer + " Ask Travis about current incentives on the home you want. " + CALL_LINE };
    }

    if (/\b(finish|granite|appliance|warranty|irrigation|water heater|countertop|included)\b/.test(q)) {
      return { id: "finishes", text: SHARED.finishes };
    }

    if (/\b(price|cost|how much|listing( price)?|priced)\b/.test(q) && !PAYMENT_RE.test(q)) {
      if (aboutGrace && !aboutCider) return { id: "price_g", text: HOMES.gracehill.label + " is listed at " + HOMES.gracehill.price + ". The builder listed a prior price of " + HOMES.gracehill.prior + ". Price and availability " + AS_OF + ". I don’t quote monthly payments or interest rates." };
      if (aboutCider && !aboutGrace) return { id: "price_c", text: HOMES.cidermill.label + " is listed at " + HOMES.cidermill.price + ". The builder listed a prior price of " + HOMES.cidermill.prior + ". Price and availability " + AS_OF + ". I don’t quote monthly payments or interest rates." };
      return { id: "price_both", text: bothPrices() };
    }

    if (aboutGrace && !aboutCider) return { id: "home_g", text: homeBlurb(HOMES.gracehill) + " Price and availability " + AS_OF + "." };
    if (aboutCider && !aboutGrace) return { id: "home_c", text: homeBlurb(HOMES.cidermill) + " Price and availability " + AS_OF + "." };

    if (/\b(what('s| is) available|homes? (ready|available)|inventory|which homes|two homes|both homes|ready now)\b/.test(q) || (aboutGrace && aboutCider)) {
      return { id: "available", text: SHARED.community + " has " + SHARED.ready + " on the tour page. " + homeBlurb(HOMES.gracehill) + " " + homeBlurb(HOMES.cidermill) };
    }

    if (/\b(lot size|how big is the lot|beds?|baths?|sq\.? ?ft|square feet|garage|single-?story|two-?story|floor plan|layout)\b/.test(q)) {
      return { id: "specs", text: "Both listed homes have 4 bedrooms, 3 bathrooms, a 2-car garage, and a lot listed as " + SHARED.lot + ". " + HOMES.gracehill.label + " is a " + HOMES.gracehill.story + " " + HOMES.gracehill.plan + " of about " + HOMES.gracehill.sqft + " square feet. " + HOMES.cidermill.label + " is a " + HOMES.cidermill.story + " " + HOMES.cidermill.plan + " of about " + HOMES.cidermill.sqft + " square feet. " + HOMES.gracehill.notes + " " + HOMES.cidermill.notes };
    }

    if (/\b(where is (it|this|devonshire|forney)|location|community)\b/.test(q)) {
      return { id: "where", text: "These homes are in " + SHARED.community + ". The model home is at " + SHARED.model + "." };
    }

    return null;
  }

  function isTourIntent(q) {
    return /\b(tour|showing|visit|see the home|walk through|book|schedule|request a (tour|time)|come by|go look)\b/i.test(String(q).replace(/[\u2018\u2019]/g, "'"));
  }

  function splitName(full) {
    var s = String(full || "").trim().replace(/\s+/g, " ");
    if (!s) return { first: "", last: "" };
    var i = s.indexOf(" ");
    if (i < 0) return { first: s, last: "" };
    return { first: s.slice(0, i), last: s.slice(i + 1) };
  }

  function digitsPhone(p) {
    var d = String(p || "").replace(/\D/g, "");
    if (d.length === 11 && d.charAt(0) === "1") d = d.slice(1);
    return d;
  }

  function validEmail(e) {
    return /^[a-z0-9._%+\-']+@[a-z0-9\-]+(\.[a-z0-9\-]+)*\.[a-z]{2,}$/i.test(String(e || "").trim());
  }

  function nextDays() {
    var tz = "America/Chicago";
    function part(d, o) { return new Intl.DateTimeFormat("en-US", Object.assign({ timeZone: tz }, o)).format(d); }
    var now = new Date();
    var out = [];
    for (var i = 0; i < 8; i++) {
      var d = new Date(now.getTime() + i * 86400000);
      var wd = part(d, { weekday: "short" });
      var md = part(d, { month: "short", day: "numeric" });
      out.push({ value: wd + ", " + md, label: i === 0 ? "Today" : (i === 1 ? "Tomorrow" : wd), sub: md, sun: wd === "Sun" });
    }
    return out;
  }

  /* ---------- lead posting ---------- */
  var endpoint = { lead_url: "", mode: "STATIC" };

  function loadEndpoint() {
    return fetch("../chat-endpoint.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("http");
      return r.json();
    }).then(function (j) {
      if (j && typeof j.lead_url === "string") endpoint.lead_url = j.lead_url;
      if (j && j.mode) endpoint.mode = j.mode;
      return endpoint;
    }).catch(function () { return endpoint; });
  }

  function postAppsScript(payload) {
    var url = endpoint.lead_url;
    if (!url || url.indexOf("http") !== 0 || !root.fetch) return Promise.resolve({ ok: false, error: "not_configured" });
    var ctl = root.AbortController ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 30000) : null;
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json(); }).then(function (data) {
      if (timer) clearTimeout(timer);
      if (data && data.ok) return { ok: true, request_number: data.request_number, via: "apps_script" };
      return { ok: false, error: (data && data.error) || "server" };
    }).catch(function () {
      if (timer) clearTimeout(timer);
      return { ok: false, error: "network" };
    });
  }

  function postBrevo(lead) {
    return new Promise(function (resolve) {
      var names = splitName(lead.name);
      var iframe = document.createElement("iframe");
      var name = "lead_sink_" + Date.now();
      iframe.name = name;
      iframe.title = "Lead submission";
      iframe.style.display = "none";
      var form = document.createElement("form");
      form.method = "POST";
      form.action = BREVO_ACTION;
      form.target = name;
      form.style.display = "none";
      var fields = {
        FIRSTNAME: names.first,
        LASTNAME: names.last,
        EMAIL: lead.email,
        SMS: digitsPhone(lead.phone),
        SMS__COUNTRY_CODE: "+1",
        TIMELINE: lead.timeline || "",
        MESSAGE: lead.message || "",
        PROPERTY: lead.property || "",
        SOURCE: lead.source || "Forney chat",
        locale: "en",
        email_address_check: lead.honeypot || ""
      };
      Object.keys(fields).forEach(function (k) {
        var input = document.createElement("input");
        input.type = "hidden";
        input.name = k;
        input.value = fields[k];
        form.appendChild(input);
      });
      document.body.appendChild(iframe);
      document.body.appendChild(form);
      var done = false;
      function finish(ok) {
        if (done) return;
        done = true;
        setTimeout(function () {
          try { form.remove(); iframe.remove(); } catch (e) {}
        }, 1500);
        resolve({ ok: ok, via: "brevo" });
      }
      iframe.onload = function () { finish(true); };
      try { form.submit(); } catch (e) { finish(false); return; }
      setTimeout(function () { finish(true); }, 3500);
    });
  }

  function submitLead(lead) {
    var payload = {
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      question: lead.question || "",
      timeline: lead.timeline || "",
      property: lead.property || "",
      tour_type: lead.tour_type || "",
      source: lead.source || "Forney chat",
      page: (root.location && location.href) || "",
      transcript: lead.transcript || "",
      consent: !!lead.consent,
      company_fax: lead.honeypot || "",
      client_id: lead.client_id || ""
    };
    return postAppsScript(payload).then(function (res) {
      if (res.ok) return res;
      return postBrevo(lead).then(function (b) {
        if (b.ok) return b;
        return res.ok ? res : b;
      });
    });
  }

  /* ---------- UI ---------- */
  if (typeof document === "undefined") {
    root.ForneyChat = { matchFaq: matchFaq, splitName: splitName, digitsPhone: digitsPhone, validEmail: validEmail, isTourIntent: isTourIntent, PAYMENT_RE: PAYMENT_RE, HOMES: HOMES };
    return;
  }

  var logEl = document.getElementById("chat-log");
  var formEl = document.getElementById("chat-form");
  var inputEl = document.getElementById("chat-input");
  if (!logEl || !formEl) return;

  var state = {
    step: "idle",
    home: "",
    day: "",
    daySun: false,
    time: "",
    tour: "",
    name: "",
    phone: "",
    email: "",
    pendingQuestion: "",
    asked: [],
    sent: false
  };
  var transcript = [];

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function addMsg(role, text, extra) {
    var wrap = el("div", "msg " + role);
    if (role === "bot") {
      var bubble = el("div", "bubble");
      bubble.appendChild(el("div", "who", "Sadie, AI assistant"));
      var p = el("p");
      p.innerHTML = text;
      bubble.appendChild(p);
      if (extra) bubble.appendChild(extra);
      wrap.appendChild(bubble);
    } else {
      var b = el("div", "bubble");
      b.appendChild(el("p")).textContent = text;
      wrap.appendChild(b);
    }
    logEl.appendChild(wrap);
    logEl.scrollTop = logEl.scrollHeight;
    transcript.push({ role: role, text: String(text).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() });
    return wrap;
  }

  function chips(items, onPick) {
    var box = el("div", "chips");
    items.forEach(function (item) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      if (item.html) b.innerHTML = item.html;
      else b.textContent = item.label;
      if (item.disabled) b.disabled = true;
      b.addEventListener("click", function () {
        if (b.disabled) return;
        Array.prototype.forEach.call(box.querySelectorAll(".chip"), function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        onPick(item);
      });
      box.appendChild(b);
    });
    return box;
  }

  function startChips() {
    return chips([
      { id: "tour", label: "Request a tour" },
      { id: "available", label: "What’s available?" },
      { id: "call", label: "Call " + PHONE_DISPLAY, href: PHONE_TEL }
    ], function (item) {
      if (item.id === "call") {
        addMsg("you", "Call " + PHONE_DISPLAY);
        addMsg("bot", "You can call Travis at <a href=\"" + PHONE_TEL + "\">" + PHONE_DISPLAY + "</a>. If it’s easier, I can also take a tour request or a question and he will call you back from that number.");
        return;
      }
      if (item.id === "available") {
        addMsg("you", "What’s available?");
        var a = matchFaq("what is available");
        addMsg("bot", (a && a.text) || "Two homes are listed as ready now in Devonshire, Forney: 1716 Gracehill Way and 1206 Cider Mill Lane. Price and availability as of Nov 30, 2026; subject to change.");
        return;
      }
      addMsg("you", "Request a tour");
      beginTour();
    });
  }

  function parseHomeParam() {
    var q = new URLSearchParams(location.search);
    var h = (q.get("home") || "").toLowerCase();
    if (/gracehill|hm-gracehill|1716/.test(h)) return "gracehill";
    if (/cider|hm-cider|1206/.test(h)) return "cidermill";
    var t = (q.get("tour") || "").toLowerCase();
    if (t === "with" || t === "own") state.tour = t;
    return "";
  }

  function beginTour(prefillHome) {
    state.step = "home";
    state.sent = false;
    if (prefillHome && HOMES[prefillHome]) state.home = prefillHome;
    var extra = chips([
      { id: "gracehill", label: HOMES.gracehill.label },
      { id: "cidermill", label: HOMES.cidermill.label },
      { id: "either", label: "Not sure yet" }
    ], function (item) {
      state.home = item.id === "either" ? "either" : item.id;
      addMsg("you", item.label);
      askDay();
    });
    var intro = "Which home would you like to tour? Showing hours are " + SHARED.hours + " Nothing is booked until Travis confirms.";
    if (state.home && HOMES[state.home]) intro = "We’ll start with " + HOMES[state.home].label + ". You can change that. " + intro;
    addMsg("bot", intro, extra);
  }

  function askDay() {
    state.step = "day";
    var days = nextDays();
    var extra = chips(days.map(function (d) {
      return { id: d.value, label: d.label, html: d.label + "<small>" + d.sub + "</small>", sun: d.sun, value: d.value };
    }), function (item) {
      state.day = item.value;
      state.daySun = !!item.sun;
      addMsg("you", item.value);
      askTime();
    });
    addMsg("bot", "Pick a day (Central Time).", extra);
  }

  function askTime() {
    state.step = "time";
    var slots = [
      { id: "Morning", label: "Morning", html: "Morning<small>10–12</small>", disabled: !!state.daySun },
      { id: "Afternoon", label: "Afternoon", html: "Afternoon<small>12–3</small>" },
      { id: "Evening", label: "Evening", html: "Evening<small>3–6</small>" }
    ];
    var extra = chips(slots, function (item) {
      state.time = item.id;
      addMsg("you", item.id);
      askTourType();
    });
    var msg = "Pick a time.";
    if (state.daySun) msg = "Sunday mornings aren’t offered. Please pick afternoon or evening.";
    addMsg("bot", msg, extra);
  }

  function askTourType() {
    state.step = "tour";
    if (state.tour === "with" || state.tour === "own") {
      addMsg("bot", state.tour === "own" ? "You asked to tour on your own. You’re still registered only after Travis handles that with the builder. He will call you to go over the process." : "You asked to tour with Travis.");
      askContact("tour");
      return;
    }
    var extra = chips([
      { id: "with", label: "Tour with Travis" },
      { id: "own", label: "Tour on my own" }
    ], function (item) {
      state.tour = item.id;
      addMsg("you", item.label);
      addMsg("bot", item.id === "own" ? "On your own: you tour alone. Travis still needs to register you with the builder before the visit, and he will call you to go over the process and answer questions. That registration is not done automatically." : "With Travis: he goes with you. He will confirm the time first.");
      askContact("tour");
    });
    addMsg("bot", "How do you want to tour?", extra);
  }

  function askContact(kind) {
    state.step = "contact";
    state.contactKind = kind; // tour | question
    var box = el("div", "gate");
    box.innerHTML = '<label>Your name <input type="text" id="lead-name" autocomplete="name" required></label>' +
      '<label>Mobile phone <input type="tel" id="lead-phone" autocomplete="tel" inputmode="tel" placeholder="(945) 403-4434" required></label>' +
      '<label>Email <input type="email" id="lead-email" autocomplete="email" required></label>' +
      '<label class="consent"><input type="checkbox" id="lead-consent"> <span>Travis Pugh, Broker may contact me by phone or email about this inquiry. Sending a message does not create a client relationship. See <a href="../privacy.html">Privacy &amp; Terms</a>.</span></label>' +
      '<button type="button" class="send" id="lead-send">Send to Travis</button>' +
      '<p class="legal" style="padding:0.6rem 0 0">He will call from ' + PHONE_DISPLAY + ' to confirm. Nothing is booked until he does. This chat does not text you and does not register you with the builder.</p>';
    addMsg("bot", kind === "tour" ? "Add your name, mobile number, and email. I’ll send this tour request to Travis." : "I don’t have a published fact that fully answers that. Add your name, mobile number, and email, and I’ll send your question to Travis. " + CALL_LINE, box);
    var btn = box.querySelector("#lead-send");
    btn.addEventListener("click", function () {
      var name = box.querySelector("#lead-name").value.trim();
      var phone = box.querySelector("#lead-phone").value.trim();
      var email = box.querySelector("#lead-email").value.trim();
      var consent = box.querySelector("#lead-consent").checked;
      var fax = (document.getElementById("company_fax") || {}).value || "";
      if (!name) { addMsg("bot", "Please add your name."); return; }
      if (digitsPhone(phone).length !== 10) { addMsg("bot", "Please add a 10-digit U.S. mobile number so Travis can call you back."); return; }
      if (!validEmail(email)) { addMsg("bot", "Please add a valid email address."); return; }
      if (!consent) { addMsg("bot", "Please check the box so Travis can contact you about this inquiry."); return; }
      state.name = name; state.phone = phone; state.email = email;
      btn.disabled = true;
      btn.textContent = "Sending…";
      sendToTravis(kind, fax).then(function (res) {
        if (res && res.ok) {
          state.sent = true;
          state.step = "idle";
          addMsg("bot", "Thanks. I sent this to Travis. " + CALL_LINE + " Nothing is booked until he confirms. You can keep asking questions, or call him at <a href=\"" + PHONE_TEL + "\">" + PHONE_DISPLAY + "</a>.");
        } else {
          btn.disabled = false;
          btn.textContent = "Send to Travis";
          addMsg("bot", "I couldn’t send that just now. Please call Travis at <a href=\"" + PHONE_TEL + "\">" + PHONE_DISPLAY + "</a> and I’ll keep your details on this screen for you to read off if you need them.");
        }
      });
    });
  }

  function timelineText() {
    var home = state.home === "cidermill" ? HOMES.cidermill.label : (state.home === "gracehill" ? HOMES.gracehill.label : "Home not picked");
    var when = (state.day ? state.day : "day not picked") + (state.time ? " · " + state.time : " · time not picked");
    var tour = state.tour === "own" ? "Tour on my own" : (state.tour === "with" ? "Tour with Travis" : "Tour type not picked");
    return "Tour request: " + when + " · " + tour + " · " + home;
  }

  function sendToTravis(kind, honeypot) {
    var property = state.home === "cidermill" ? HOMES.cidermill.label : (state.home === "gracehill" ? HOMES.gracehill.label : "Not sure yet");
    var q = state.pendingQuestion || (kind === "tour" ? "Tour request" : "");
    if (state.asked.length) {
      q = (q ? q + "\n" : "") + "Also asked in chat: " + state.asked.slice(-8).join(" | ");
    }
    var lead = {
      name: state.name,
      phone: state.phone,
      email: state.email,
      question: q,
      timeline: kind === "tour" ? timelineText() : (state.pendingQuestion || ""),
      property: property,
      tour_type: state.tour || "",
      source: "Forney chat",
      consent: true,
      honeypot: honeypot || "",
      client_id: "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      message: (kind === "tour" ? timelineText() + "\n" : "") + (q || "") + "\nCallback: " + PHONE_DISPLAY + "\nRegistration: not submitted (Travis handles; SIMULATED only). LIVE_SMS off.",
      transcript: transcript.slice(-20).map(function (m) { return m.role + ": " + m.text; }).join("\n")
    };
    return submitLead(lead);
  }

  function handleUser(text) {
    var q = String(text || "").trim();
    if (!q) return;
    addMsg("you", q);

    if (isTourIntent(q) && state.step === "idle") {
      var maybe = /\b(gracehill|1716|olive)\b/i.test(q) ? "gracehill" : (/\b(cider|1206|sequoia)\b/i.test(q) ? "cidermill" : (state.home || parseHomeParam() || ""));
      beginTour(maybe);
      return;
    }

    var faq = matchFaq(q);
    if (faq) {
      state.asked.push(q);
      addMsg("bot", faq.text + (faq.id === "no_payments" ? "" : " Want me to request a tour, or send Travis another question?"));
      return;
    }

    state.pendingQuestion = q;
    state.asked.push(q);
    if (state.name && state.phone && state.email) {
      addMsg("bot", "I don’t have a published fact that fully answers that. I’ll send it to Travis now.");
      sendToTravis("question", (document.getElementById("company_fax") || {}).value || "").then(function (res) {
        if (res && res.ok) addMsg("bot", "Sent. " + CALL_LINE);
        else addMsg("bot", "I couldn’t send that just now. Please call Travis at <a href=\"" + PHONE_TEL + "\">" + PHONE_DISPLAY + "</a>.");
      });
    } else {
      askContact("question");
    }
  }

  formEl.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = inputEl.value;
    inputEl.value = "";
    handleUser(v);
  });

  loadEndpoint().then(function () {
    var homePref = parseHomeParam();
    if (homePref) state.home = homePref;
    var greet = "Hi, I’m Sadie, Travis Pugh’s AI assistant. I can answer questions about the two homes in Devonshire (Forney) that are on the tour page, and I can send Travis a tour request or a question. I’ll only use facts already published on that page. For anything else, " + CALL_LINE + " You can also call him at <a href=\"" + PHONE_TEL + "\">" + PHONE_DISPLAY + "</a>.";
    addMsg("bot", greet, startChips());
  });

  root.ForneyChat = { matchFaq: matchFaq, splitName: splitName, digitsPhone: digitsPhone, validEmail: validEmail, isTourIntent: isTourIntent };
})(typeof window !== "undefined" ? window : this);
