/*!
 * Armaan FinMitra — website chat widget
 * v1.0 · 14 Dec 2026
 * Drop-in: <script src="armaan-chatbot.js" defer></script>
 * Sends leads to the same Google Sheet as lead-form.html, and offers a
 * pre-filled WhatsApp message as a backup.
 */
(function () {
  "use strict";
  if (window.__AFM_CHAT_V1__) return;
  window.__AFM_CHAT_V1__ = true;

  var CFG = {
    whatsapp: "919433834757",
    phoneDial: "+919433834757",
    phoneText: "+91 94338 34757",
    scriptUrl: "https://script.google.com/macros/s/AKfycbyNuv0eB-a-zGtXgN1EOtS74F8DiO4V9K1gIK9YO_HJpJCC176M2jRkSIPFEo5-r3aJ/exec",
    version: "v1.3",
    stamp: "14 Dec 2026"
  };

  var PRODUCTS = {
    insurance: [
      "Health Insurance", "Motor Insurance", "Life / Term Insurance",
      "Home Insurance", "Fire & Burglary", "General Insurance",
      "Marine / Transit", "CPM (Plant & Machinery)", "WC (Workmen)",
      "Travel Insurance"
    ],
    loan: [
      "Personal Loan", "Business Loan", "Home Loan",
      "Loan Against Property", "Car Loan", "Two-wheeler Loan",
      "Gold Loan", "Education Loan", "Tractor Loan",
      "Machinery Loan", "Commercial Vehicle Loan"
    ]
  };

  var T = {
    en: {
      sub: "Free advice · Insurance & Loans",
      hello: "Hello! Which language would you like?",
      greet: "Great. What do you need help with?",
      insurance: "Insurance", loan: "Loan", renewal: "Policy renewal",
      claim: "Claim help", other: "Something else",
      insQ: "Which insurance?",
      loanQ: "Which loan?",
      renewQ: "Which policy do you want to renew?",
      claimQ: "Which policy is the claim for?",
      amtQ: "Roughly how much are you thinking?",
      amt: ["Under ₹1 lakh", "₹1–5 lakh", "₹5–25 lakh", "Above ₹25 lakh", "Not decided yet"],
      otherOk: "No problem — tell us briefly on the call and we will help.",
      nameQ: "What is your name?",
      namePh: "Your name",
      phoneQ: "Your 10-digit mobile number?",
      phonePh: "10-digit number",
      badName: "Please type your name (at least 2 letters).",
      badPhone: "That does not look like a 10-digit mobile number. Please type it again.",
      consentQ: "May we call or WhatsApp you about this? Insurance and loans are subject to eligibility; terms apply.",
      consentBtn: "Yes, contact me",
      sending: "Sending…",
      thanks: "Thank you, {n}. Your details are saved. Our team will call you back soon — if you do not hear from us, tap WhatsApp below.",
      errSend: "That could not be sent. Please use the WhatsApp button below — your details are already filled in.",
      waBtn: "Send on WhatsApp",
      callBtn: "Call now",
      restart: "Start again",
      send: "Send",
      close: "Close chat",
      open: "Chat with Armaan FinMitra",
      waIntro: "Hello Armaan FinMitra, I need help with this:",
      lName: "Name", lPhone: "Phone", lNeed: "Need", lAmount: "Amount", lLang: "Language"
    },
    bn: {
      sub: "ফ্রি পরামর্শ · ইনস্যুরেন্স ও লোন",
      hello: "নমস্কার! কোন ভাষায় কথা বলব?",
      greet: "বলুন, কী নিয়ে সাহায্য দরকার?",
      insurance: "ইনস্যুরেন্স", loan: "লোন", renewal: "পলিসি রিনিউয়াল",
      claim: "ক্লেইমে সাহায্য", other: "অন্য কিছু",
      insQ: "কোন ইনস্যুরেন্স?",
      loanQ: "কোন লোন?",
      renewQ: "কোন পলিসি রিনিউ করতে চান?",
      claimQ: "কোন পলিসির ক্লেইম?",
      amtQ: "মোটামুটি কত টাকার কথা ভাবছেন?",
      amt: ["₹1 লাখের কম", "₹1–5 লাখ", "₹5–25 লাখ", "₹25 লাখের বেশি", "এখনও ঠিক করিনি"],
      otherOk: "ঠিক আছে — কল করে সংক্ষেপে বলুন, আমরা দেখে নেব।",
      nameQ: "আপনার নাম কী?",
      namePh: "আপনার নাম",
      phoneQ: "আপনার ১০ ডিজিটের মোবাইল নম্বর?",
      phonePh: "১০ ডিজিটের নম্বর",
      badName: "অনুগ্রহ করে নাম লিখুন (কমপক্ষে ২ অক্ষর)।",
      badPhone: "নম্বরটি ১০ ডিজিটের মোবাইল নম্বর মনে হচ্ছে না। আবার লিখুন।",
      consentQ: "আমরা কি ফোন বা হোয়াটসঅ্যাপে যোগাযোগ করতে পারি? ইনস্যুরেন্স ও লোন যোগ্যতা সাপেক্ষে, শর্ত প্রযোজ্য।",
      consentBtn: "হ্যাঁ, যোগাযোগ করুন",
      sending: "পাঠানো হচ্ছে…",
      thanks: "ধন্যবাদ, {n}। আপনার তথ্য সেভ হয়েছে। আমাদের টিম শীঘ্রই কল করবে — না পেলে নিচের হোয়াটসঅ্যাপে পাঠান।",
      errSend: "পাঠানো গেল না। নিচের হোয়াটসঅ্যাপ বোতামে ট্যাপ করুন — তথ্য আগেই ভরা আছে।",
      waBtn: "হোয়াটসঅ্যাপে পাঠান",
      callBtn: "এখনই কল করুন",
      restart: "আবার শুরু",
      send: "পাঠান",
      close: "চ্যাট বন্ধ করুন",
      open: "আরমান ফিনমিত্রের সাথে চ্যাট করুন",
      waIntro: "নমস্কার আরমান ফিনমিত্র, এই বিষয়ে সাহায্য দরকার:",
      lName: "নাম", lPhone: "ফোন", lNeed: "প্রয়োজন", lAmount: "পরিমাণ", lLang: "ভাষা"
    },
    hi: {
      sub: "मुफ़्त सलाह · बीमा और लोन",
      hello: "नमस्ते! किस भाषा में बात करें?",
      greet: "बताइए, किस चीज़ में मदद चाहिए?",
      insurance: "बीमा", loan: "लोन", renewal: "पॉलिसी रिन्यूअल",
      claim: "क्लेम में मदद", other: "कुछ और",
      insQ: "कौन सा बीमा?",
      loanQ: "कौन सा लोन?",
      renewQ: "कौन सी पॉलिसी रिन्यू करनी है?",
      claimQ: "किस पॉलिसी का क्लेम है?",
      amtQ: "लगभग कितनी राशि सोच रहे हैं?",
      amt: ["₹1 लाख से कम", "₹1–5 लाख", "₹5–25 लाख", "₹25 लाख से ज़्यादा", "अभी तय नहीं"],
      otherOk: "ठीक है — कॉल पर संक्षेप में बताइए, हम देख लेंगे।",
      nameQ: "आपका नाम क्या है?",
      namePh: "आपका नाम",
      phoneQ: "आपका 10 अंकों का मोबाइल नंबर?",
      phonePh: "10 अंकों का नंबर",
      badName: "कृपया अपना नाम लिखें (कम से कम 2 अक्षर)।",
      badPhone: "यह 10 अंकों का मोबाइल नंबर नहीं लगता। कृपया दोबारा लिखें।",
      consentQ: "क्या हम आपको फ़ोन या व्हाट्सएप पर संपर्क कर सकते हैं? बीमा और लोन पात्रता के अधीन हैं, नियम लागू।",
      consentBtn: "हाँ, संपर्क करें",
      sending: "भेजा जा रहा है…",
      thanks: "धन्यवाद, {n}। आपकी जानकारी सेव हो गई है। हमारी टीम जल्द कॉल करेगी — कॉल न आए तो नीचे व्हाट्सएप पर भेजें।",
      errSend: "भेजा नहीं जा सका। नीचे व्हाट्सएप बटन दबाएँ — जानकारी पहले से भरी है।",
      waBtn: "व्हाट्सएप पर भेजें",
      callBtn: "अभी कॉल करें",
      restart: "फिर से शुरू करें",
      send: "भेजें",
      close: "चैट बंद करें",
      open: "अरमान फिनमित्र से चैट करें",
      waIntro: "नमस्ते अरमान फिनमित्र, इस बारे में मदद चाहिए:",
      lName: "नाम", lPhone: "फ़ोन", lNeed: "ज़रूरत", lAmount: "राशि", lLang: "भाषा"
    }
  };

  var CSS = `
  :host{all:initial}
  *{box-sizing:border-box;margin:0;padding:0}
  .launcher{
    position:fixed;left:18px;bottom:24px;z-index:2147483000;
    width:58px;height:58px;border-radius:50%;border:0;cursor:pointer;
    background:linear-gradient(180deg,#F2D68F,#D4A73A);
    box-shadow:0 10px 26px rgba(0,0,0,.45);
    display:grid;place-items:center;transition:transform .16s ease,box-shadow .16s ease;
  }
  .launcher:hover{transform:translateY(-2px) scale(1.04);box-shadow:0 14px 30px rgba(0,0,0,.5)}
  .launcher:focus-visible{outline:3px solid #F2D68F;outline-offset:3px}
  .launcher svg{width:28px;height:28px;display:block}
  .panel{
    position:fixed;left:18px;bottom:96px;z-index:2147483000;
    width:378px;max-width:calc(100vw - 24px);
    height:min(586px,calc(100vh - 130px));
    display:none;flex-direction:column;overflow:hidden;
    background:#0E1730;border:1px solid rgba(212,167,58,.30);border-radius:18px;
    box-shadow:0 24px 60px rgba(0,0,0,.6);
    font-family:"DM Sans",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
    color:#EEF1F8;
  }
  .panel[data-open="1"]{display:flex}
  .hd{
    display:flex;align-items:center;gap:10px;padding:13px 14px;
    background:linear-gradient(180deg,#16264A,#111E3A);
    border-bottom:1px solid rgba(212,167,58,.18);flex:0 0 auto;
  }
  .hd__logo{
    width:36px;height:36px;border-radius:10px;flex:0 0 auto;display:grid;place-items:center;
    background:linear-gradient(180deg,#F2D68F,#D4A73A);color:#241A02;
    font:700 17px/1 "Instrument Serif",Georgia,serif;
  }
  .hd__txt{flex:1 1 auto;min-width:0}
  .hd__txt b{display:block;font:400 19px/1.15 "Instrument Serif",Georgia,serif;color:#F2D68F}
  .hd__txt small{display:block;font-size:11.5px;color:#9BA8C2;letter-spacing:.02em;margin-top:2px}
  .hd__close{
    flex:0 0 auto;width:32px;height:32px;border-radius:9px;cursor:pointer;
    background:transparent;border:1px solid rgba(255,255,255,.12);color:#9BA8C2;
    font:400 20px/1 system-ui,sans-serif;
  }
  .hd__close:hover{border-color:rgba(212,167,58,.5);color:#F2D68F}
  .hd__close:focus-visible{outline:2px solid #F2D68F;outline-offset:2px}
  .log{
    flex:1 1 auto;overflow-y:auto;overscroll-behavior:contain;
    padding:14px;display:flex;flex-direction:column;gap:9px;
    background:radial-gradient(120% 60% at 50% 0%,rgba(212,167,58,.05),transparent 70%);
    scrollbar-width:thin;
  }
  .msg{
    max-width:84%;padding:10px 13px;border-radius:14px;font-size:14.5px;line-height:1.45;
    word-wrap:break-word;overflow-wrap:anywhere;white-space:pre-line;
    animation:pop .18s ease-out;
  }
  .msg.bot{align-self:flex-start;background:#16264A;color:#EEF1F8;border-bottom-left-radius:5px;border:1px solid rgba(255,255,255,.05)}
  .msg.user{align-self:flex-end;background:linear-gradient(180deg,#F2D68F,#D4A73A);color:#241A02;font-weight:500;border-bottom-right-radius:5px}
  .typing{align-self:flex-start;display:flex;gap:4px;padding:12px 14px;background:#16264A;border-radius:14px;border-bottom-left-radius:5px}
  .typing i{width:6px;height:6px;border-radius:50%;background:#9BA8C2;animation:blink 1.1s infinite}
  .typing i:nth-child(2){animation-delay:.16s}
  .typing i:nth-child(3){animation-delay:.32s}
  @keyframes blink{0%,60%,100%{opacity:.28;transform:translateY(0)}30%{opacity:1;transform:translateY(-2px)}}
  @keyframes pop{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
  .chips{
    flex:0 0 auto;display:flex;flex-wrap:wrap;gap:7px;padding:0 14px 12px;
    max-height:172px;overflow-y:auto;overscroll-behavior:contain;
  }
  .chips[hidden]{display:none}
  .chip{
    border:1px solid rgba(212,167,58,.42);background:rgba(212,167,58,.07);
    color:#F2D68F;border-radius:999px;padding:8px 13px;font:500 13px/1.2 inherit;
    font-family:inherit;cursor:pointer;transition:background .14s,border-color .14s,transform .1s;
  }
  .chip:hover{background:rgba(212,167,58,.17);border-color:#D4A73A}
  .chip:active{transform:scale(.97)}
  .chip:focus-visible{outline:2px solid #F2D68F;outline-offset:2px}
  .chip--wide{width:100%;text-align:left;border-radius:11px}
  .chip--go{background:linear-gradient(180deg,#F2D68F,#D4A73A);color:#241A02;border-color:transparent;font-weight:700}
  .chip--wa{background:#25D366;color:#04240F;border-color:transparent;font-weight:700}
  .chip--wa:hover{background:#2ee273}
  .composer{
    flex:0 0 auto;display:flex;gap:8px;padding:0 12px 12px;
  }
  .composer[hidden]{display:none}
  .composer input{
    flex:1 1 auto;min-width:0;padding:12px 13px;border-radius:11px;font-family:inherit;font-size:15px;
    background:#16264A;border:1px solid rgba(255,255,255,.10);color:#EEF1F8;outline:none;
  }
  .composer input::placeholder{color:#7F8CA6}
  .composer input:focus{border-color:rgba(212,167,58,.65)}
  .composer button{
    flex:0 0 auto;padding:0 16px;border-radius:11px;border:0;cursor:pointer;
    background:linear-gradient(180deg,#F2D68F,#D4A73A);color:#241A02;font:700 14px/1 inherit;font-family:inherit;
  }
  .composer button:focus-visible{outline:2px solid #F2D68F;outline-offset:2px}
  .ft{
    flex:0 0 auto;display:flex;justify-content:space-between;gap:8px;
    padding:7px 14px 9px;border-top:1px solid rgba(255,255,255,.06);
    font-size:10.5px;color:#6F7C96;letter-spacing:.02em;
  }
  .ft a{color:#8FA0BE;text-decoration:none}
  .ft a:hover{color:#F2D68F}
  @media (max-width:600px){
    .launcher{left:14px;width:54px;height:54px}
    .panel{
      left:8px;right:8px;bottom:8px;width:auto;max-width:none;
      height:calc(100vh - 16px);height:calc(100dvh - 16px);border-radius:16px;
    }
    .msg{max-width:88%}
    .chips{max-height:34vh}
  }
  @media (prefers-reduced-motion:reduce){
    .msg,.launcher,.chip{animation:none!important;transition:none!important}
    .typing i{animation:none;opacity:.6}
  }
  `;

  var HTML = `
  <button class="launcher" type="button" aria-haspopup="dialog" aria-expanded="false">
    <svg viewBox="0 0 24 24" fill="#241A02" aria-hidden="true"><path d="M12 3C6.9 3 3 6.6 3 11c0 2.3 1.1 4.4 2.9 5.9L5 21l4.2-1.6c.9.2 1.8.3 2.8.3 5.1 0 9-3.6 9-8s-3.9-8-9-8zm0 13.9c-.8 0-1.6-.1-2.3-.3l-.4-.1-2.4.9.6-2.2-.3-.3C5.9 14.3 5 12.7 5 11c0-3.3 3.1-6 7-6s7 2.7 7 6-3.1 5.9-7 5.9z"/></svg>
  </button>
  <section class="panel" role="dialog" aria-modal="false" aria-label="Armaan FinMitra chat" data-open="0">
    <div class="hd">
      <div class="hd__logo" aria-hidden="true">A</div>
      <div class="hd__txt"><b>Armaan FinMitra</b><small class="hd__sub"></small></div>
      <button class="hd__close" type="button" aria-label="Close">&times;</button>
    </div>
    <div class="log" role="log" aria-live="polite" aria-atomic="false"></div>
    <div class="chips" role="group" hidden></div>
    <form class="composer" hidden>
      <input type="text" autocomplete="off" enterkeyhint="send">
      <button type="submit"></button>
    </form>
    <div class="ft">
      <span>Armaan FinMitra · Kolkata</span>
      <span class="ft__stamp"></span>
    </div>
  </section>
  `;

  var host = document.createElement("div");
  host.id = "afm-chat-root";
  var shadow = host.attachShadow({ mode: "open" });
  var style = document.createElement("style");
  style.textContent = CSS;
  shadow.appendChild(style);
  var shell = document.createElement("div");
  shell.innerHTML = HTML;
  while (shell.firstChild) shadow.appendChild(shell.firstChild);

  var launcher = shadow.querySelector(".launcher");
  var panel = shadow.querySelector(".panel");
  var subEl = shadow.querySelector(".hd__sub");
  var closeBtn = shadow.querySelector(".hd__close");
  var log = shadow.querySelector(".log");
  var chipsEl = shadow.querySelector(".chips");
  var composer = shadow.querySelector(".composer");
  var input = shadow.querySelector(".composer input");
  var sendBtn = shadow.querySelector(".composer button");
  var stampEl = shadow.querySelector(".ft__stamp");

  var state = { lang: "en", need: "", type: "", amount: "", name: "", phone: "" };
  var running = false;
  var opened = false;

  function t(key) {
    var pack = T[state.lang] || T.en;
    return pack[key] !== undefined ? pack[key] : T.en[key];
  }

  function sleep(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  function scrollDown() {
    log.scrollTop = log.scrollHeight;
  }

  function addMsg(who, text) {
    var el = document.createElement("div");
    el.className = "msg " + who;
    el.textContent = text;
    log.appendChild(el);
    scrollDown();
    return el;
  }

  var typingEl = null;
  function typingOn() {
    if (typingEl) return;
    typingEl = document.createElement("div");
    typingEl.className = "typing";
    typingEl.innerHTML = "<i></i><i></i><i></i>";
    log.appendChild(typingEl);
    scrollDown();
  }
  function typingOff() {
    if (!typingEl) return;
    if (typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
    typingEl = null;
  }

  async function botSay(text, delay) {
    typingOn();
    await sleep(delay || 420);
    typingOff();
    addMsg("bot", text);
  }

  function clearChips() {
    chipsEl.innerHTML = "";
    chipsEl.hidden = true;
  }

  function askChips(items, wide) {
    return new Promise(function (resolve) {
      chipsEl.innerHTML = "";
      chipsEl.hidden = false;
      items.forEach(function (item) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (wide ? " chip--wide" : "") + (item.cls ? " " + item.cls : "");
        b.textContent = item.label;
        b.addEventListener("click", function () {
          clearChips();
          addMsg("user", item.label);
          resolve(item.value);
        });
        chipsEl.appendChild(b);
      });
      chipsEl.scrollTop = 0;
    });
  }

  function askText(opts) {
    return new Promise(function (resolve) {
      input.value = "";
      input.type = opts.type || "text";
      input.setAttribute("inputmode", opts.inputMode || "text");
      input.setAttribute("maxlength", opts.maxlength || "60");
      input.placeholder = opts.placeholder || "";
      input.setAttribute("aria-label", opts.placeholder || "");
      sendBtn.textContent = t("send");
      composer.hidden = false;
      if (window.matchMedia("(pointer:fine)").matches) input.focus();

      function onSubmit(e) {
        e.preventDefault();
        var v = input.value.trim();
        if (opts.validate) {
          var err = opts.validate(v);
          if (err) { addMsg("bot", err); return; }
        }
        composer.removeEventListener("submit", onSubmit);
        composer.hidden = true;
        input.value = "";
        addMsg("user", v);
        resolve(v);
      }
      composer.addEventListener("submit", onSubmit);
    });
  }

  function cleanPhone(raw) {
    var d = String(raw || "").replace(/\D/g, "");
    if (d.length === 12 && d.slice(0, 2) === "91") d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }

  function waLink() {
    var lines = [t("waIntro"), ""];
    if (state.type) lines.push(t("lNeed") + ": " + state.type);
    if (state.amount) lines.push(t("lAmount") + ": " + state.amount);
    if (state.name) lines.push(t("lName") + ": " + state.name);
    if (state.phone) lines.push(t("lPhone") + ": " + state.phone);
    return "https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function reset() {
    state = { lang: state.lang || "en", need: "", type: "", amount: "", name: "", phone: "" };
    clearChips();
    composer.hidden = true;
    log.innerHTML = "";
    typingEl = null;
  }

  async function pickType(kind, question) {
    await botSay(question, 360);
    var list = PRODUCTS[kind] || PRODUCTS.insurance;
    var items = list.map(function (name) { return { label: name, value: name }; });
    state.type = await askChips(items, true);
  }

  async function askNeed() {
    var need = await askChips([
      { label: t("insurance"), value: "insurance" },
      { label: t("loan"), value: "loan" },
      { label: t("renewal"), value: "renewal" },
      { label: t("claim"), value: "claim" },
      { label: t("other"), value: "other" }
    ]);
    state.need = need;

    if (need === "insurance") {
      await pickType("insurance", t("insQ"));
    } else if (need === "loan") {
      await pickType("loan", t("loanQ"));
    } else if (need === "renewal") {
      await pickType("insurance", t("renewQ"));
      state.type = "Renewal: " + state.type;
    } else if (need === "claim") {
      await pickType("insurance", t("claimQ"));
      state.type = "Claim: " + state.type;
    } else {
      await botSay(t("otherOk"), 320);
    }

    await botSay(t("amtQ"), 340);
    var amtLabels = t("amt");
    var amtItems = amtLabels.map(function (label) { return { label: label, value: label }; });
    state.amount = await askChips(amtItems, true);

    await botSay(t("nameQ"), 320);
    state.name = await askText({
      placeholder: t("namePh"),
      maxlength: 50,
      validate: function (v) {
        return v.replace(/[^\p{L}]/gu, "").length < 2 ? t("badName") : null;
      }
    });

    await botSay(t("phoneQ"), 320);
    state.phone = await askText({
      placeholder: t("phonePh"),
      type: "tel",
      inputMode: "numeric",
      maxlength: 14,
      validate: function (v) {
        return /^[6-9]\d{9}$/.test(cleanPhone(v)) ? null : t("badPhone");
      }
    });
    state.phone = cleanPhone(state.phone);

    await botSay(t("consentQ"), 380);
    await askChips([{ label: t("consentBtn"), value: "yes", cls: "chip--go" }], true);

    await send();
  }

  async function send() {
    var ack = addMsg("bot", t("sending"));

    var body = new URLSearchParams();
    body.append("company", "");
    body.append("name", state.name);
    body.append("phone", state.phone);
    body.append("whatsapp", "Yes");
    body.append("district", "");
    body.append("service", state.type || state.need);
    body.append("forwhom", "");
    body.append("age", "");
    body.append("calltime", "");
    body.append("consent", "Yes");
    body.append("source", "chatbot");
    body.append("details", (state.need || "") + " | " + (state.type || "") + " | " + (state.amount || ""));
    body.append("lang", state.lang);

    var ok = false;
    try {
      var res = await fetch(CFG.scriptUrl, { method: "POST", mode: "no-cors", body: body });
      ok = !!res;
    } catch (err) {
      ok = false;
    }

    try {
      var backup = JSON.parse(localStorage.getItem("afmChatLeads") || "[]");
      backup.push({
        at: new Date().toISOString(), name: state.name, phone: state.phone,
        need: state.need, type: state.type, amount: state.amount,
        lang: state.lang, sent: ok
      });
      localStorage.setItem("afmChatLeads", JSON.stringify(backup.slice(-25)));
    } catch (e) { /* storage full or blocked — ignore */ }

    if (typeof window.gtag === "function") {
      try { window.gtag("event", "generate_lead", { source: "chatbot", service: state.type || state.need }); } catch (e) {}
    }

    if (ack && ack.parentNode) ack.parentNode.removeChild(ack);

    if (ok) {
      await botSay(t("thanks").replace("{n}", state.name), 260);
    } else {
      await botSay(t("errSend"), 260);
    }

    await askChips([
      { label: t("waBtn"), value: "wa", cls: "chip--wa" },
      { label: t("callBtn"), value: "call" }
    ], true).then(function (v) {
      if (v === "wa") {
        window.open(waLink(), "_blank", "noopener");
      } else {
        window.location.href = "tel:" + CFG.phoneDial;
      }
    });

    clearChips();
    var again = await askChips([{ label: t("restart"), value: "again" }], true);
    if (again === "again") start();
  }

  async function start() {
    if (running) return;
    running = true;
    try {
      reset();
      subEl.textContent = T[state.lang] ? T[state.lang].sub : T.en.sub;
      stampEl.textContent = CFG.version + " · " + CFG.stamp;
      await botSay(t("hello"), 240);
      var lang = await askChips([
        { label: "English", value: "en" },
        { label: "বাংলা", value: "bn" },
        { label: "हिन्दी", value: "hi" }
      ]);
      state.lang = lang;
      subEl.textContent = t("sub");
      applyLangLabels();
      await botSay(t("greet"), 300);
      await askNeed();
    } finally {
      running = false;
    }
  }

  function openPanel() {
    if (opened) return;
    opened = true;
    panel.setAttribute("data-open", "1");
    launcher.setAttribute("aria-expanded", "true");
    if (!log.childNodes.length) start();
    else if (window.matchMedia("(pointer:fine)").matches && !composer.hidden) input.focus();
  }

  function closePanel() {
    if (!opened) return;
    opened = false;
    panel.setAttribute("data-open", "0");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  launcher.addEventListener("click", function () {
    if (opened) closePanel(); else openPanel();
  });
  closeBtn.addEventListener("click", closePanel);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && opened) closePanel();
  });

  function applyLangLabels() {
    launcher.setAttribute("aria-label", t("open"));
    closeBtn.setAttribute("aria-label", t("close"));
    sendBtn.textContent = t("send");
  }

  function mount() {
    if (!document.body) return;
    document.body.appendChild(host);
    subEl.textContent = T.en.sub;
    stampEl.textContent = CFG.version + " · " + CFG.stamp;
    applyLangLabels();
    positionLauncher();
  }

  // Keep the button clear of the site's fixed bottom bar (.mbar) on phones.
  function positionLauncher() {
    var barH = 0;
    var bar = document.querySelector(".mbar");
    if (bar) {
      var cs = window.getComputedStyle(bar);
      var r = bar.getBoundingClientRect();
      if (cs.display !== "none" && cs.visibility !== "hidden" && r.height > 0) barH = r.height;
    }
    var narrow = window.innerWidth <= 600;
    launcher.style.bottom = (barH > 0 ? Math.round(barH + 14) : (narrow ? 84 : 24)) + "px";
  }

  window.addEventListener("resize", positionLauncher);
  window.addEventListener("orientationchange", positionLauncher);

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
