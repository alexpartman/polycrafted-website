/* The Polycrafted studio assistant: guided questions, AI answers, lead form. */
(function () {
  if (window.__pcChat) return; window.__pcChat = true;
  var F = 'font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,Helvetica,Arial,sans-serif;';
  var css = ''
  + '.pc-launch{position:fixed;right:20px;bottom:20px;z-index:998;width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0;background:rgba(250,248,244,.72);-webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);color:#2b2824;border:1px solid rgba(255,255,255,.7);cursor:pointer;box-shadow:0 8px 28px rgba(40,34,26,.18),0 1px 2px rgba(40,34,26,.12);transition:transform .25s cubic-bezier(.22,1,.36,1),opacity .2s ease}'
  + '.pc-launch:hover{transform:scale(1.06)}.pc-launch.off{opacity:0;pointer-events:none;transform:scale(.9)}'
  + '.pc-launch svg{width:22px;height:22px}'
  + '.pc-launch.home{bottom:68px}'
  + '.pc-panel{position:fixed;right:20px;bottom:20px;z-index:999;width:376px;max-width:calc(100vw - 24px);height:580px;max-height:calc(100svh - 40px);display:flex;flex-direction:column;background:rgba(248,246,241,.74);-webkit-backdrop-filter:blur(34px) saturate(1.8);backdrop-filter:blur(34px) saturate(1.8);color:#1d1b18;border:1px solid rgba(255,255,255,.65);border-radius:26px;overflow:hidden;box-shadow:0 30px 80px rgba(40,34,26,.26),0 2px 6px rgba(40,34,26,.10);' + F + 'transform:translateY(16px) scale(.97);transform-origin:bottom right;opacity:0;pointer-events:none;transition:transform .34s cubic-bezier(.22,1,.36,1),opacity .24s ease}'
  + '.pc-panel.on{transform:none;opacity:1;pointer-events:auto}'
  + '.pc-head{display:flex;align-items:center;padding:16px 16px 12px 20px;flex-shrink:0;border-bottom:1px solid rgba(60,52,42,.08)}'
  + '.pc-head b{font-size:15px;font-weight:600;letter-spacing:-.01em}'
  + '.pc-x{margin-left:auto;width:30px;height:30px;border-radius:50%;background:rgba(60,52,42,.08);border:0;color:#5d574f;font-size:18px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .15s}.pc-x:hover{background:rgba(60,52,42,.16)}'
  + '.pc-thread{flex:1;overflow-y:auto;padding:16px 14px 8px;display:flex;flex-direction:column;gap:6px}'
  + '.pc-thread::-webkit-scrollbar{width:0}'
  + '.pc-b{max-width:84%;padding:9px 14px;font-size:15px;line-height:1.42;letter-spacing:-.005em;white-space:pre-wrap;word-wrap:break-word;border-radius:19px;animation:pcin .28s cubic-bezier(.22,1,.36,1) both}'
  + '.pc-b.in{align-self:flex-start;background:rgba(255,255,255,.78);border-bottom-left-radius:6px;box-shadow:0 1px 1px rgba(40,34,26,.05)}'
  + '.pc-b.out{align-self:flex-end;background:#8c7a66;color:#fff;border-bottom-right-radius:6px}'
  + '.pc-dots{align-self:flex-start;background:rgba(255,255,255,.78);border-radius:19px;border-bottom-left-radius:6px;padding:13px 15px;display:flex;gap:5px}'
  + '.pc-dots i{width:7px;height:7px;border-radius:50%;background:#a39a8d;animation:pcbl 1.3s infinite ease-in-out}.pc-dots i:nth-child(2){animation-delay:.18s}.pc-dots i:nth-child(3){animation-delay:.36s}'
  + '.pc-chips{display:flex;flex-wrap:wrap;gap:6px;padding:6px 0 6px}'
  + '.pc-chip{padding:8px 13px;border-radius:999px;border:1px solid rgba(60,52,42,.14);background:rgba(255,255,255,.55);font-size:13.5px;font-weight:500;line-height:1.2;color:#2b2824;cursor:pointer;transition:background .15s,color .15s,border-color .15s;' + F + '}'
  + '.pc-chip:hover{background:#8c7a66;border-color:#8c7a66;color:#fff}'
  + '.pc-foot{padding:10px 12px 14px;flex-shrink:0;display:grid;gap:10px}'
  + '.pc-row{display:flex;gap:8px;align-items:center;background:rgba(255,255,255,.8);border:1px solid rgba(60,52,42,.10);border-radius:999px;padding:4px 4px 4px 16px}'
  + '.pc-row input{flex:1;min-width:0;border:0;background:transparent;padding:8px 0;font-size:16px;line-height:1.3;color:#1d1b18;outline:none;' + F + '}'
  + '.pc-row input::placeholder,.pc-form input::placeholder,.pc-form textarea::placeholder{color:#a39a8d}'
  + '.pc-send{flex-shrink:0;width:34px;height:34px;border-radius:50%;background:#8c7a66;color:#fff;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:opacity .15s,transform .15s}.pc-send:disabled{opacity:.3;cursor:default}.pc-send:not(:disabled):hover{transform:scale(1.06)}.pc-send svg{width:16px;height:16px}'
  + '.pc-cta{background:none;border:0;padding:0 0 0 6px;text-align:left;font-size:13.5px;font-weight:500;color:#7a6955;cursor:pointer;' + F + '}.pc-cta:hover{color:#4f4336}'
  + '.pc-form{display:none;gap:8px}.pc-form.on{display:grid}'
  + '.pc-form input,.pc-form textarea{width:100%;border:1px solid rgba(60,52,42,.10);background:rgba(255,255,255,.8);border-radius:14px;padding:11px 14px;font-size:16px;line-height:1.3;color:#1d1b18;outline:none;' + F + '}'
  + '.pc-form input:focus,.pc-form textarea:focus,.pc-row:focus-within{border-color:rgba(140,122,102,.7);box-shadow:0 0 0 3px rgba(140,122,102,.14)}'
  + '.pc-form textarea{resize:none;height:64px}'
  + '.pc-form label{font-size:13px;font-weight:600;color:#5d574f;padding-left:4px}'
  + '.pc-go{padding:13px;border-radius:14px;background:#8c7a66;color:#fff;border:0;font-size:15px;font-weight:600;cursor:pointer;transition:opacity .15s;' + F + '}.pc-go:disabled{opacity:.35;cursor:default}'
  + '.pc-back{background:none;border:0;padding:0 0 0 4px;text-align:left;font-size:13.5px;font-weight:500;color:#7a6955;cursor:pointer;' + F + '}'
  + 'footer .legal{padding-bottom:84px}'
  + '@keyframes pcin{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}@keyframes pcbl{0%,60%,100%{opacity:.3}30%{opacity:1}}'
  + '@media(max-width:820px){.pc-launch.home{bottom:78px}}'
  + '@media(max-width:640px){.pc-launch{right:14px;bottom:14px;width:50px;height:50px}.pc-panel{right:8px;left:8px;bottom:8px;width:auto;max-width:none;height:82svh;max-height:82svh}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var STEPS = [
    { key: 'project', q: 'What do you have in mind?', opts: ['A painting for a room', 'A mural', 'A series for a project', 'A piece from a reference image', 'Sculpture or a custom object', 'Not sure yet'] },
    { key: 'role', q: 'And you are?', opts: ['Interior designer', 'Architect', 'Stager', 'Hotel or hospitality', 'Film or music production', 'Private client'] }
  ];
  var S = { step: 0, answers: {}, msgs: [], log: [], greeted: false, sent: false, turns: 0 };
  try { var sv = JSON.parse(sessionStorage.getItem('pc_chat') || 'null'); if (sv && sv.log) S = sv; } catch (e) {}
  function save() { try { sessionStorage.setItem('pc_chat', JSON.stringify(S)); } catch (e) {} }

  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  var launch = el('button', 'pc-launch', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 0 1-.9-3.8A8.38 8.38 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5z"/></svg>');
  if (document.querySelector('.g-bar')) launch.classList.add('home');
  launch.type = 'button'; launch.setAttribute('aria-label', 'Open the studio assistant');
  var panel = el('div', 'pc-panel'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'The Polycrafted studio assistant');
  panel.innerHTML = '<div class="pc-head"><b>The Polycrafted</b><button class="pc-x" type="button" aria-label="Close">&times;</button></div>'
    + '<div class="pc-thread" aria-live="polite"></div>'
    + '<div class="pc-foot">'
    + '<div class="pc-row"><input type="text" placeholder="Ask a question..." autocomplete="off" maxlength="600" aria-label="Your question"><button class="pc-send" type="button" aria-label="Send" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></button></div>'
    + '<button class="pc-cta" type="button">Send my details to the studio &rarr;</button>'
    + '<div class="pc-form"><button class="pc-back" type="button">&larr; Back to the chat</button><label>Your details</label>'
    + '<input type="text" name="name" placeholder="Name" autocomplete="name"><input type="email" name="email" placeholder="Email" autocomplete="email"><input type="tel" name="phone" placeholder="Phone (optional)" autocomplete="tel">'
    + '<textarea name="note" placeholder="The room, the idea, the date (optional)" maxlength="800"></textarea>'
    + '<button class="pc-go" type="button" disabled>Send to the studio</button></div>'
    + '</div>';
  document.body.appendChild(launch); document.body.appendChild(panel);
  var thread = panel.querySelector('.pc-thread'), row = panel.querySelector('.pc-row'), input = row.querySelector('input'), send = panel.querySelector('.pc-send'),
      cta = panel.querySelector('.pc-cta'), form = panel.querySelector('.pc-form'), go = panel.querySelector('.pc-go'),
      fName = form.querySelector('[name=name]'), fEmail = form.querySelector('[name=email]'), fPhone = form.querySelector('[name=phone]'), fNote = form.querySelector('[name=note]');

  function scroll() { thread.scrollTop = thread.scrollHeight; }
  function draw(text, who) { var b = el('div', 'pc-b ' + who); b.textContent = text; thread.appendChild(b); scroll(); return b; }
  function say(text, who) { S.log.push({ t: text, w: who }); if (S.log.length > 60) S.log.shift(); save(); return draw(text, who); }
  function typing(ms, fn) { var d = el('div', 'pc-dots', '<i></i><i></i><i></i>'); thread.appendChild(d); scroll(); setTimeout(function () { d.remove(); fn(); }, ms); }
  function clearChips() { var c = thread.querySelector('.pc-chips'); if (c) c.remove(); }
  function chips() {
    clearChips(); if (S.step >= STEPS.length) return;
    var st = STEPS[S.step], wrap = el('div', 'pc-chips');
    st.opts.forEach(function (o) { var c = el('button', 'pc-chip'); c.type = 'button'; c.textContent = o; c.onclick = function () { pick(o); }; wrap.appendChild(c); });
    thread.appendChild(wrap); scroll();
  }
  function pick(o) {
    var st = STEPS[S.step]; clearChips(); S.answers[st.key] = o; S.step++; say(o, 'out');
    typing(600, function () {
      if (S.step < STEPS.length) { say(STEPS[S.step].q, 'in'); chips(); }
      else say('Thank you. Ask me anything about how a commission works, or send your details and the studio will reply within one business day.', 'in');
    });
  }
  function greet() {
    if (S.greeted) return; S.greeted = true; save();
    typing(700, function () {
      say('Hello. I am the studio’s assistant. I can explain how a custom piece is commissioned, sized and made.', 'in');
      setTimeout(function () { typing(500, function () { say(STEPS[0].q, 'in'); chips(); }); }, 300);
    });
  }
  function restore() { thread.innerHTML = ''; S.log.forEach(function (m) { draw(m.t, m.w); }); if (S.step < STEPS.length && S.greeted) chips(); }
  function fallback() { say('I cannot answer that here right now. Send your details and the studio will reply personally within one business day.', 'in'); showForm(); }
  function ask(text) {
    clearChips(); S.step = STEPS.length; say(text, 'out'); S.msgs.push({ role: 'user', content: text }); if (S.msgs.length > 12) S.msgs = S.msgs.slice(-12); save();
    var d = el('div', 'pc-dots', '<i></i><i></i><i></i>'); thread.appendChild(d); scroll(); send.disabled = true; input.disabled = true;
    function done() { d.remove(); input.disabled = false; input.focus(); }
    fetch('/.netlify/functions/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: S.msgs, context: { project: S.answers.project || '', role: S.answers.role || '', page: location.pathname } }) })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (j) { done(); var a = (j && j.reply || '').trim(); if (!a) return fallback(); S.msgs.push({ role: 'assistant', content: a }); S.turns++; say(a, 'in'); })
      .catch(function () { done(); S.msgs.pop(); fallback(); });
  }
  function showForm() { form.classList.add('on'); row.style.display = 'none'; cta.style.display = 'none'; scroll(); }
  function hideForm() { form.classList.remove('on'); row.style.display = ''; cta.style.display = S.sent ? 'none' : ''; }
  function okEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
  function ready() { go.disabled = !(fName.value.trim() && okEmail(fEmail.value.trim())); }
  [fName, fEmail].forEach(function (i) { i.addEventListener('input', ready); });
  input.addEventListener('input', function () { send.disabled = !input.value.trim(); });
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && input.value.trim()) { var v = input.value.trim(); input.value = ''; send.disabled = true; ask(v); } });
  send.addEventListener('click', function () { var v = input.value.trim(); if (!v) return; input.value = ''; send.disabled = true; ask(v); });
  cta.addEventListener('click', showForm);
  form.querySelector('.pc-back').addEventListener('click', hideForm);
  go.addEventListener('click', function () {
    var name = fName.value.trim(), email = fEmail.value.trim(); if (!name || !okEmail(email)) return;
    var transcript = S.log.map(function (m) { return (m.w === 'out' ? 'Visitor: ' : 'Assistant: ') + m.t; }).join('\n').slice(-3000);
    var body = new URLSearchParams({ 'form-name': 'chat-lead', name: name, email: email, phone: fPhone.value.trim(), note: fNote.value.trim(), project: S.answers.project || '', role: S.answers.role || '', page: location.pathname, transcript: transcript });
    go.disabled = true;
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
      .then(function (r) { if (!r.ok) throw 0; S.sent = true; hideForm(); say('Thank you, ' + name.split(' ')[0] + '. The studio has your details and will reply within one business day.', 'in'); })
      .catch(function () { go.disabled = false; say('That did not go through. Please try again, or write to info@thepolycrafted.com.', 'in'); });
  });
  function open() { panel.classList.add('on'); launch.classList.add('off'); setTimeout(function () { if (S.greeted) { if (!thread.children.length) restore(); } else greet(); if (S.sent) cta.style.display = 'none'; }, 250); }
  function close() { panel.classList.remove('on'); launch.classList.remove('off'); }
  launch.addEventListener('click', open); panel.querySelector('.pc-x').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
