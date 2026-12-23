/* VtrixOrbit lead assistant: rule-based, no paid service */
(function () {
  var steps = [
    ["Industry Type", "What type of business do you run?", ["Manufacturing", "Trading & Distribution", "Retail", "Education", "Other"]],
    ["Major Business Challenges", "What do you most want to fix?", ["Inventory", "Sales & CRM", "Accounts & GST", "Production", "Something else"]],
    ["Current Software ERP", "What do you use today?", ["Tally", "Excel", "Other ERP", "Nothing yet"]],
    ["Contact Person Name", "Your name?"],
    ["Company Name", "Company name?"],
    ["Company Location", "Which city are you in?"],
    ["Mobile Number", "Your mobile number, so our consultant can call you?"]
  ];
  var css = "#lb{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:30}" +
    "#lp{position:fixed;right:16px;bottom:calc(76px + env(safe-area-inset-bottom,0px));width:min(340px,calc(100vw - 32px));height:min(460px,70vh);z-index:30;display:flex;flex-direction:column;background:#0d1a3a;border:1px solid #1f3366;border-radius:16px;overflow:hidden}" +
    "#lp[hidden]{display:none}#ll{flex:1;overflow-y:auto;padding:12px}#ll p{margin:0 0 8px;padding:8px 12px;border-radius:12px;background:#12306a;width:fit-content;max-width:85%;overflow-wrap:anywhere}" +
    "#ll p.me{margin-left:auto;background:#1c5bd8}#lo{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px}#lo button{background:none;color:#e8eefc;border:1px solid #2f8cff;border-radius:16px;padding:6px 10px;cursor:pointer}" +
    "#lf{display:flex;gap:6px;padding:10px;border-top:1px solid #1f3366}#lf button{margin:0;padding:8px 16px}";
  document.head.appendChild(document.createElement("style")).textContent = css;
  document.body.insertAdjacentHTML("beforeend",
    '<button id="lb" class="btn" aria-expanded="false">Chat with us</button>' +
    '<div id="lp" hidden role="dialog" aria-label="VtrixOrbit assistant"><div id="ll" aria-live="polite"></div><div id="lo"></div>' +
    '<div id="lf"><input id="li" aria-label="Your answer" placeholder="Type your answer"><button class="btn" id="ls">Send</button></div></div>');
  var $ = function (id) { return document.getElementById(id); };
  var i = 0, data = {}, started = false;

  function say(text, me) {
    var p = document.createElement("p");
    p.textContent = text;
    if (me) p.className = "me";
    $("ll").appendChild(p);
    $("ll").scrollTop = $("ll").scrollHeight;
  }
  function ask() {
    say(steps[i][1]);
    $("lo").textContent = "";
    (steps[i][2] || []).forEach(function (option) {
      var b = document.createElement("button");
      b.textContent = option;
      b.onclick = function () { answer(option); };
      $("lo").appendChild(b);
    });
  }
  function answer(value) {
    value = value.trim();
    if (!value || i >= steps.length) return;
    say(value, true);
    $("li").value = "";
    if (steps[i][0] === "Mobile Number") {
      var digits = value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 13) return say("Please enter a valid mobile number, at least 10 digits.");
    }
    data[steps[i][0]] = value;
    if (++i < steps.length) return ask();
    finish();
  }
  function finish() {
    $("lo").textContent = "";
    $("lf").style.display = "none";
    data.Timestamp = new Date().toISOString();
    if (SCRIPT_URL.indexOf("https://") === 0) {
      fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", body: JSON.stringify(data) }).catch(function () {});
    }
    var text = "New ERP enquiry (website chat)\n" + Object.keys(data).map(function (k) { return k + ": " + data[k]; }).join("\n");
    say("Thank you. Tap below and press send in WhatsApp so we receive your details.");
    var a = document.createElement("a");
    a.className = "btn";
    a.textContent = "Send on WhatsApp";
    a.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
    a.target = "_blank";
    a.rel = "noopener";
    $("lo").appendChild(a);
  }
  $("lb").onclick = function () {
    var open = $("lp").hidden;
    $("lp").hidden = !open;
    this.setAttribute("aria-expanded", open);
    this.textContent = open ? "Close chat" : "Chat with us";
    if (open && !started) {
      started = true;
      say("Hello! A few quick questions and our ERP consultant will contact you. We use your details only to reply to this enquiry.");
      ask();
    }
  };
  $("ls").onclick = function () { answer($("li").value); };
  $("li").onkeydown = function (e) { if (e.key === "Enter") answer(this.value); };
})();
