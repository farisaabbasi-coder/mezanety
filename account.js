/* The account button in the menu bar, and the sign-in / account window. */
const Account = (() => {
  let dlg, btn, afterLogin = null, tab = "in";
  const planName = p => t(p === "family" ? "Family" : p === "plus" ? "Plus" : "Free");
  const fmtDate = iso => new Date(iso).toLocaleDateString(LANG === "ar" ? "ar-EG" : LANG === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long" });

  function build() {
    const wrap = document.querySelector("nav.top .wrap"); if (!wrap) return;
    btn = document.createElement("button");
    btn.type = "button"; btn.className = "acctBtn"; btn.setAttribute("aria-haspopup", "dialog");
    btn.addEventListener("click", () => open());
    const lang = wrap.querySelector(".langDD"); wrap.insertBefore(btn, lang || null);

    dlg = document.createElement("dialog"); dlg.className = "acct"; dlg.setAttribute("aria-labelledby", "acTitle");
    document.body.appendChild(dlg);
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    paintBtn(); MZ.onUser(paintBtn);
  }

  // a slim gold bar under the menu while you're in a demo account
  function demoBar() {
    let bar = document.querySelector(".demobar");
    if (!MZ.isDemo()) { if (bar) bar.remove(); return; }
    const plan = MZ.state.user.plan;
    if (!bar) {
      bar = document.createElement("div"); bar.className = "demobar"; bar.setAttribute("role", "status");
      document.querySelector("nav.top")?.after(bar);
    }
    bar.innerHTML = `<span><b>${esc(t(plan === "family" ? "Family demo" : "Plus demo"))}</b><span class="long"> · ${esc(t("everything in this plan is unlocked"))}</span></span><button type="button">${esc(t("Leave demo"))}</button>`;
    bar.querySelector("button").addEventListener("click", async () => { await MZ.logout(); toast(t("You're back on the free version")); });
  }
  // before Supabase answers, the button shows the account saved from the last visit, so the menu bar
  // has its final size from the very first frame (page changes then glide instead of jumping)
  let settled = false;
  const savedUser = () => { try { const v = JSON.parse(localStorage.getItem("mz-snap-me")); return v && v.data && v.data.name ? v.data : null; } catch (e) { return null; } };
  function paintBtn() {
    if (settled) demoBar();
    if (!btn) return;
    const u = settled ? MZ.state.user : (MZ.state.user || savedUser());
    btn.innerHTML = u
      ? `<span class="av" aria-hidden="true">${esc(u.name.trim()[0] || "?").toUpperCase()}</span><span class="nm">${esc(u.name.split(" ")[0])}</span>${u.plan !== "free" ? `<span class="pb">${esc(planName(u.plan))}</span>` : ""}`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span class="nm">${esc(t("Sign in"))}</span>`;
    btn.setAttribute("aria-label", u ? t("Your account") : t("Sign in"));
  }

  const modeNote = () => MZ.online() ? "" :
    `<p class="demo-note">${esc(t("Demo mode: the server isn't running here, so your account is saved in this browser only."))}</p>`;

  function paint(msg) {
    const u = MZ.state.user;
    if (!u) {
      dlg.innerHTML = `<form method="dialog" class="ac-in" novalidate>
        <button class="sv-x" type="button" data-x aria-label="${esc(t("Close"))}">×</button>
        <h2 id="acTitle">${esc(t(tab === "in" ? "Welcome back" : "Create your free account"))}</h2>
        ${msg ? `<p class="ac-msg">${esc(msg)}</p>` : ""}
        <div class="seg2" role="tablist">
          <button type="button" role="tab" aria-selected="${tab === "in"}" data-tab="in">${esc(t("Sign in"))}</button>
          <button type="button" role="tab" aria-selected="${tab === "up"}" data-tab="up">${esc(t("Create account"))}</button>
        </div>
        ${MZ.canGoogle() ? `<button class="btn ghost gbtn" type="button" data-google style="width:100%"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg><span>${esc(t("Continue with Google"))}</span></button>
          <div class="ac-or"><span>${esc(t("or with a username"))}</span></div>` : ""}
        <div class="field"><label for="acE">${esc(t(tab === "up" ? "Username" : "Username or email"))}</label><input id="acE" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="80" dir="ltr" required>
          ${tab === "up" ? `<div class="hint">${esc(t("English letters and numbers, like ahmed22"))}</div>` : ""}</div>
        <div class="field"><label for="acP">${esc(t("Password"))}</label><input id="acP" type="password" autocomplete="${tab === "up" ? "new-password" : "current-password"}" minlength="8" required>
          ${tab === "up" ? `<div class="hint">${esc(t("At least 8 characters"))}</div>` : MZ.state.mode === "cloud" ? `<button type="button" class="linkbtn" data-forgot>${esc(t("Forgot your password?"))}</button>` : ""}</div>
        <div class="err" id="acErr" role="alert"></div>
        <button class="btn" type="submit" style="width:100%">${esc(t(tab === "in" ? "Sign in" : "Create account"))}</button>
        ${modeNote()}
      </form>`;
      dlg.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.tab; paint(msg); }));
      dlg.querySelector("[data-google]")?.addEventListener("click", async e => {
        const b = e.currentTarget; b.classList.add("busy"); b.disabled = true;
        try { try { sessionStorage.setItem("mz-after-google", "1"); } catch (er) {} await MZ.google(); }   // the page goes to Google now
        catch (x) { dlg.querySelector("#acErr").textContent = x.message; b.classList.remove("busy"); b.disabled = false; }
      });
      dlg.querySelector("[data-forgot]")?.addEventListener("click", async e => {
        const err = dlg.querySelector("#acErr"), em = dlg.querySelector("#acE").value;
        if (!em.includes("@")) { err.textContent = t("Accounts made with a username can't reset by email. Message us from the Contact page and we'll help."); return; }
        try { await MZ.resetPassword(em); err.textContent = ""; toast(t("We sent a link to {e} to choose a new password.", { e: em.trim() }), "ok"); }
        catch (x) { err.textContent = x.message; }
      });
      dlg.querySelector("form").addEventListener("submit", async e => {
        e.preventDefault();
        const err = dlg.querySelector("#acErr"), sub = dlg.querySelector("[type=submit]");
        err.textContent = ""; sub.disabled = true; sub.classList.add("busy");
        try {
          const raw = dlg.querySelector("#acE").value.trim(), em = MZ.toLogin(raw), pw = dlg.querySelector("#acP").value;
          const user = tab === "up" ? await MZ.signup(raw, em, pw) : await MZ.login(em, pw);
          toast(t("Hi {n}, you're signed in", { n: user.name.split(" ")[0] }), "ok");
          const next = afterLogin; afterLogin = null;
          if (next) { dlg.close(); next(); } else paint();
        } catch (x) { err.textContent = x.message; dlg.querySelector("form").classList.remove("shake"); void dlg.offsetWidth; dlg.querySelector("form").classList.add("shake"); }
        finally { sub.disabled = false; sub.classList.remove("busy"); }
      });
    } else {
      const plan = MZ.plan(), paid = plan !== "free", onTrial = MZ.onTrial();
      const note = onTrial ? t("Free trial until {d}", { d: fmtDate(new Date(MZ.trial.end).toISOString()) })
        : paid && u.planUntil ? t("Free trial until {d}", { d: fmtDate(u.planUntil) })
        : paid ? t("Unlimited plans · all 59 recipes") : t("Your free trial has ended");
      dlg.innerHTML = `<div class="ac-in">
        <button class="sv-x" type="button" data-x aria-label="${esc(t("Close"))}">×</button>
        <div class="ac-head"><span class="av big" aria-hidden="true">${esc(u.name.trim()[0] || "?").toUpperCase()}</span>
          <div><h2 id="acTitle">${esc(u.name)}</h2><p class="muted" style="margin:0" dir="ltr">${esc(MZ.shown(u.email))}</p></div></div>
        <div class="ac-plan ${paid ? "paid" : ""}">
          <div><span class="muted small">${esc(t("Your plan"))}</span><b>${esc(paid ? planName(plan) : t("No plan yet"))}</b>
          <span class="small">${esc(note)}</span></div>
          ${plan === "family" ? "" : `<a class="btn small" href="subscribe.html">${esc(t(paid ? "Compare plans" : "Choose a plan"))}</a>`}
        </div>
        <ul class="ac-links">
          <li><a href="planner.html#saved">${esc(t("My saved plans"))} <span class="tag grey">${u.saved}</span></a></li>
          ${u.role === "admin" ? `<li><a href="prices.html#admin">${esc(t("Edit prices (admin)"))}</a></li><li><a href="contact.html#inbox">${esc(t("Messages (admin)"))}</a></li>` : ""}
          <li><a href="subscribe.html">${esc(t("Compare plans"))}</a></li>
        </ul>
        <button class="btn ghost" type="button" data-set style="width:100%;margin-bottom:8px">${esc(t("Account settings"))}</button>
        <button class="btn ghost" type="button" data-out style="width:100%">${esc(t("Sign out"))}</button>
        ${modeNote()}
      </div>`;
      dlg.querySelector("[data-set]").addEventListener("click", () => settings());
      dlg.querySelector("[data-out]").addEventListener("click", async () => { await MZ.logout(); toast(t("You're signed out")); dlg.close(); });
      dlg.querySelector("[data-trial]")?.addEventListener("click", () => { dlg.close(); trial("plus"); });
      dlg.querySelector("[data-free]")?.addEventListener("click", async () => { await MZ.subscribe("free"); toast(t("You're back on the free plan")); paint(); });
    }
    dlg.querySelector("[data-x]").addEventListener("click", () => dlg.close());
  }

  /* ---------- account settings: name, password, your data, delete ---------- */
  function settings() {
    const u = MZ.state.user; if (!u) return paint();
    const demoAcct = MZ.isDemo();
    dlg.innerHTML = `<div class="ac-in ac-set">
      <button class="sv-x" type="button" data-x aria-label="${esc(t("Close"))}">×</button>
      <button class="ac-back" type="button" data-back>← ${esc(t("Your account"))}</button>
      <h2 id="acTitle">${esc(t("Account settings"))}</h2>
      <form class="ac-sec" data-f="name" novalidate><h3>${esc(t("Your name"))}</h3>
        <div class="field"><label class="sr" for="stN">${esc(t("Your name"))}</label><input id="stN" autocomplete="name" maxlength="60" value="${esc(u.name)}" required></div>
        <div class="err" role="alert"></div><button class="btn small" type="submit">${esc(t("Save name"))}</button></form>
      ${demoAcct ? "" : `<form class="ac-sec" data-f="pw" novalidate><h3>${esc(t("Change password"))}</h3>
        <input type="email" autocomplete="username" value="${esc(u.email)}" hidden>
        <div class="field"><label for="stC">${esc(t("Current password"))}</label><input id="stC" type="password" autocomplete="current-password" required></div>
        <div class="field"><label for="stP">${esc(t("New password"))}</label><input id="stP" type="password" autocomplete="new-password" minlength="8" required><div class="hint">${esc(t("At least 8 characters"))}${MZ.state.mode === "server" ? " · " + esc(t("Your other devices will be signed out.")) : ""}</div></div>
        <div class="err" role="alert"></div><button class="btn small" type="submit">${esc(t("Change password"))}</button></form>`}
      <section class="ac-sec"><h3>${esc(t("Your data"))}</h3>
        <p class="small muted">${esc(t("Download everything Mezanety keeps about you: your account, saved plans, tastes and the list on this device."))}</p>
        <button class="btn ghost small" type="button" data-export>${esc(t("Download my data"))}</button></section>
      ${demoAcct ? "" : `<form class="ac-sec danger" data-f="del" novalidate><h3>${esc(t("Delete account"))}</h3>
        <p class="small">${esc(t("This deletes your account and saved plans for good. It can't be undone."))}</p>
        <div class="field"><label for="stD">${esc(t("Type your password to confirm"))}</label><input id="stD" type="password" autocomplete="current-password" required></div>
        <label class="chk"><input type="checkbox" id="stOk" required> ${esc(t("I understand my account can't be brought back"))}</label>
        <div class="err" role="alert"></div><button class="btn small del" type="submit">${esc(t("Delete my account"))}</button></form>`}
    </div>`;
    const run = (form, fn) => form && form.addEventListener("submit", async e => {
      e.preventDefault();
      const err = form.querySelector(".err"), b = form.querySelector("[type=submit]");
      err.textContent = ""; b.disabled = true; b.classList.add("busy");
      try { await fn(); } catch (x) { err.textContent = x.message; }
      finally { b.disabled = false; b.classList.remove("busy"); }
    });
    run(dlg.querySelector("[data-f=name]"), async () => { await MZ.rename(dlg.querySelector("#stN").value); toast(t("Name saved"), "ok"); });
    run(dlg.querySelector("[data-f=pw]"), async () => {
      await MZ.changePassword(dlg.querySelector("#stC").value, dlg.querySelector("#stP").value);
      dlg.querySelector("#stC").value = dlg.querySelector("#stP").value = ""; toast(t("Password changed"), "ok");
    });
    run(dlg.querySelector("[data-f=del]"), async () => {
      if (!dlg.querySelector("#stOk").checked) throw new Error(t("Tick the box to confirm"));
      await MZ.deleteAccount(dlg.querySelector("#stD").value);
      dlg.close(); toast(t("Your account was deleted"));
    });
    dlg.querySelector("[data-export]").addEventListener("click", async e => { try { await MZ.exportData(); } catch (x) { toast(x.message, "bad"); } });
    dlg.querySelector("[data-back]").addEventListener("click", () => paint());
    dlg.querySelector("[data-x]").addEventListener("click", () => dlg.close());
    dlg.querySelector("#stN").focus();
  }

  function open(msg, startTab) {
    if (!dlg) return;
    if (startTab) tab = startTab;
    paint(msg);
    if (!dlg.open) dlg.showModal();
    const f = dlg.querySelector("input"); if (f) f.focus();
  }

  // start a free trial; asks the person to sign in or make an account first
  async function trial(plan, billing) {
    if (!MZ.state.user) {
      afterLogin = () => trial(plan, billing);
      return open(t("Create a free account first. Then your 14-day trial starts straight away."), "up");
    }
    try {
      const u = await MZ.subscribe(plan, billing || "month");
      toast(t("{p} is on, free until {d}. Enjoy!", { p: planName(u.plan), d: fmtDate(u.planUntil) }), "ok");
      // a small gold burst from the button that was pressed (unlocking is rare, so it can celebrate)
      const b = document.activeElement && document.activeElement !== document.body ? document.activeElement.getBoundingClientRect() : null;
      if (typeof Motion !== "undefined") Motion.burst(b ? b.left + b.width / 2 : null, b ? b.top + b.height / 2 : null);
    } catch (e) { toast(e.message, "bad"); }
  }

  build();                                         // right away: the menu bar is complete before the page first shows
  MZ.ready(() => { settled = true; paintBtn(); });
  return { open, trial, planName, settings };
})();
