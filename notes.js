/* A small Notes app. The visitor writes a note and it posts straight to
   Web3Forms, which relays it to INBOX — no mail client opens on their side.
   If that request fails for any reason, the mail app is offered as a fallback
   so a written note is never simply lost. */

const WEB3FORMS_KEY = "226b0843-f25c-4eef-b036-d2baa3d5280c";
const INBOX = "manhayko@gmail.com";

const NOTES_TEXT = {
  en: {
    app: "Notes", folder: "Notes",
    welcomeTitle: "Leave a note for me",
    welcomeBody: [
      "Thanks for looking around.",
      "If you want to get in touch — a question, some feedback, or just hello — press the compose button in the toolbar and write me a note.",
      "When you're done, hit Send and it comes straight to me."
    ],
    newTitle: "New Note",
    placeholder: "Write your note…\n\nFirst line becomes the subject.",
    send: "Send", compose: "New note",
    replyPlaceholder: "your email (optional, so I can reply)",
    idle: "Sends privately via Web3Forms",
    sending: "Sending…",
    sent: "Sent. Thank you — I'll read it.",
    empty: "Write something first, then Send.",
    failed: "Couldn't send.",
    useMail: "Use mail app instead",
    today: "Today"
  },
  zh: {
    app: "备忘录", folder: "备忘录",
    welcomeTitle: "给我留言",
    welcomeBody: [
      "谢谢你来看看。",
      "想联系我的话——提问、反馈，或者只是打个招呼——点工具栏里的新建按钮，写点什么。",
      "写完后点「发送」，会直接寄给我。"
    ],
    newTitle: "新备忘录",
    placeholder: "写下你的留言……\n\n第一行会作为主题。",
    send: "发送", compose: "新建备忘录",
    replyPlaceholder: "你的邮箱（选填，方便我回复）",
    idle: "通过 Web3Forms 私密发送",
    sending: "发送中……",
    sent: "已发送，谢谢你——我会看的。",
    empty: "先写点内容，再发送。",
    failed: "发送失败。",
    useMail: "改用邮件应用",
    today: "今天"
  }
};

const NW_ICONS = {
  compose: `<svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M17.6 3.4a1.6 1.6 0 0 1 0 2.3l-.9.9-2.3-2.3.9-.9a1.6 1.6 0 0 1 2.3 0z"
            fill="currentColor"/>
      <path d="M13.3 5.2 4.6 13.9 3.6 18.4l4.5-1 8.7-8.7-3.5-3.5z" fill="currentColor"/>
    </svg>`,
  share: `<svg viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d="M11 14V3.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M7.4 7 11 3.4 14.6 7" stroke="currentColor" stroke-width="1.9"
            stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M5 11.4v6.1A1.5 1.5 0 0 0 6.5 19h9a1.5 1.5 0 0 0 1.5-1.5v-6.1"
            stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
    </svg>`
};

function initNotes() {
  const win = document.createElement("div");
  win.className = "notes-win";
  win.id = "notes-win";
  win.hidden = true;
  document.body.appendChild(win);

  let draft = null;          // { title, body } once the visitor composes
  let replyTo = "";
  let viewing = "welcome";
  let status = "idle";       // idle | sending | sent | failed

  const N = () => NOTES_TEXT[typeof lang !== "undefined" && lang === "zh" ? "zh" : "en"];

  function dateLabel() {
    return new Date().toLocaleDateString(
      typeof lang !== "undefined" && lang === "zh" ? "zh-CN" : "en-GB",
      { day: "numeric", month: "short", year: "numeric" }
    );
  }

  function footHtml() {
    const t = N();
    if (status === "sending") return `<span class="nw-via">${t.sending}</span>`;
    if (status === "sent")    return `<span class="nw-ok">${t.sent}</span>`;
    if (status === "failed")
      return `<span class="nw-hint">${t.failed}</span>
              <button class="nw-fallback" data-act="mailto">${t.useMail}</button>`;
    return `<span class="nw-via">${t.idle}</span>`;
  }

  function render() {
    const t = N();
    const preview = draft ? (draft.body.split("\n").find(Boolean) || "").slice(0, 30) : "";
    const canSend = !!(draft && draft.body.trim()) && status !== "sending";

    win.innerHTML = `
      <div class="nw-bar">
        <div class="nw-bar-left">
          <div class="nw-lights">
            <button class="wl wl-close" aria-label="Close"><span>&#10005;</span></button>
            <span class="wl wl-min"></span>
            <span class="wl wl-max"></span>
          </div>
          <button class="nw-tool" data-act="compose" title="${t.compose}"
                  aria-label="${t.compose}">${NW_ICONS.compose}</button>
        </div>

        <div class="nw-title">${t.app}</div>

        <div class="nw-bar-right">
          <button class="nw-tool ${canSend ? "" : "is-disabled"}" data-act="send"
                  title="${t.send}" aria-label="${t.send}">${NW_ICONS.share}</button>
        </div>
      </div>

      <div class="nw-body">
        <aside class="nw-list">
          <div class="nw-list-head">${t.folder}</div>
          <button class="nw-item ${viewing === "welcome" ? "is-active" : ""}" data-open="welcome">
            <span class="nw-item-title">${t.welcomeTitle}</span>
            <span class="nw-item-meta">${dateLabel()}</span>
          </button>
          ${draft ? `
            <button class="nw-item ${viewing === "draft" ? "is-active" : ""}" data-open="draft">
              <span class="nw-item-title">${draft.title || t.newTitle}</span>
              <span class="nw-item-meta">${t.today} &nbsp;·&nbsp; ${preview || "…"}</span>
            </button>` : ""}
        </aside>

        <section class="nw-editor">
          <div class="nw-date">${dateLabel()}</div>
          ${viewing === "welcome"
            ? `<div class="nw-read">
                 <h3>${t.welcomeTitle}</h3>
                 ${t.welcomeBody.map(l => `<p>${l}</p>`).join("")}
               </div>`
            : `<textarea class="nw-input" placeholder="${t.placeholder}">${draft.body}</textarea>
               <input class="nw-reply" type="email" autocomplete="email"
                      placeholder="${t.replyPlaceholder}" value="${replyTo}">`}
          <div class="nw-foot">${footHtml()}</div>
        </section>
      </div>`;

    wire();
  }

  function wire() {
    win.querySelector(".wl-close").addEventListener("click", () => (win.hidden = true));

    win.querySelectorAll("[data-open]").forEach(b =>
      b.addEventListener("click", () => { viewing = b.dataset.open; render(); })
    );

    const input = win.querySelector(".nw-input");
    if (input) {
      input.addEventListener("input", () => {
        draft.body = input.value;
        draft.title = (input.value.split("\n").find(Boolean) || "").slice(0, 40);
        if (status === "sent" || status === "failed") status = "idle";
        const title = win.querySelector('[data-open="draft"] .nw-item-title');
        if (title) title.textContent = draft.title || N().newTitle;
        win.querySelector('[data-act="send"]')
           .classList.toggle("is-disabled", !input.value.trim());
      });
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }

    const reply = win.querySelector(".nw-reply");
    if (reply) reply.addEventListener("input", () => (replyTo = reply.value));

    win.querySelector('[data-act="compose"]').addEventListener("click", () => {
      if (!draft) draft = { title: "", body: "" };
      viewing = "draft";
      status = "idle";
      render();
    });

    win.querySelector('[data-act="send"]').addEventListener("click", send);

    const fb = win.querySelector('[data-act="mailto"]');
    if (fb) fb.addEventListener("click", openMail);

    makeDraggable(win, win.querySelector(".nw-bar"));
  }

  function parts() {
    const text = (draft ? draft.body : "").trim();
    const lines = text.split("\n");
    return {
      text,
      subject: (lines[0] || "A note from your site").slice(0, 78),
      body: lines.slice(1).join("\n").trim() || text
    };
  }

  function openMail() {
    const { subject, body } = parts();
    window.location.href =
      `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function send() {
    const { text, subject } = parts();
    if (!text) {
      const foot = win.querySelector(".nw-foot");
      foot.innerHTML = `<span class="nw-hint">${N().empty}</span>`;
      setTimeout(() => { if (status === "idle") foot.innerHTML = footHtml(); }, 2600);
      return;
    }

    status = "sending";
    render();

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio note — ${subject}`,
          from_name: "Portfolio visitor",
          email: replyTo.trim() || undefined,   // becomes reply-to when given
          message: text,
          botcheck: ""                          // honeypot Web3Forms checks
        })
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "rejected");
      status = "sent";
      draft = null;
      viewing = "welcome";
      replyTo = "";
    } catch (err) {
      console.warn("Web3Forms send failed:", err);
      status = "failed";
    }
    render();
  }

  function makeDraggable(el, handle) {
    handle.addEventListener("pointerdown", e => {
      if (e.target.closest(".wl") || e.target.closest(".nw-tool")) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - r.left, dy = e.clientY - r.top;
      handle.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");
      const move = ev => {
        el.style.left = Math.min(Math.max(0, ev.clientX - dx), innerWidth - r.width) + "px";
        el.style.top = Math.min(Math.max(30, ev.clientY - dy), innerHeight - 60) + "px";
      };
      const up = ev => {
        handle.releasePointerCapture(ev.pointerId);
        el.classList.remove("is-dragging");
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", up);
      };
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", up);
    });
  }

  window.openNotes = () => {
    render();
    win.hidden = false;
    if (!win.dataset.placed) {
      win.style.left = Math.round((innerWidth - 700) / 2) + "px";
      win.style.top = Math.round(innerHeight * 0.13) + "px";
      win.dataset.placed = "1";
    }
  };
  window.refreshNotes = () => { if (!win.hidden) render(); };

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !win.hidden) win.hidden = true;
  });
}
