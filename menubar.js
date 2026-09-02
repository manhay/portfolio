/* macOS-style menu bar: cat menu, File directory, and the right-hand status
   cluster. Depends on PROJECTS (projects.js) and the page's `lang`. */

/* Monogram mark: initials inside a ring, on a glass disc. Uses currentColor
   so it inherits the bar's vibrancy rather than carrying its own palette. */
const CAT_GLYPH = `
  <svg viewBox="0 0 26 26" class="mb-cat-svg" aria-hidden="true">
    <circle cx="13" cy="13" r="11.3" fill="currentColor" opacity=".15"/>
    <circle cx="13" cy="13" r="11.3" fill="none" stroke="currentColor"
            stroke-width="1.5" opacity=".9"/>
    <text x="13" y="16.9" text-anchor="middle"
          font-family="-apple-system, BlinkMacSystemFont, SF Pro Text, Helvetica, sans-serif"
          font-size="9.6" font-weight="700" letter-spacing=".3"
          fill="currentColor">MK</text>
  </svg>`;

const MB_ICONS = {
  wifi: `
    <svg viewBox="0 0 20 14" class="mb-glyph" aria-hidden="true">
      <path d="M10 12.2 L7.4 9.2 A4 4 0 0 1 12.6 9.2 Z" fill="currentColor"/>
      <path d="M4.6 6.4 A8.4 8.4 0 0 1 15.4 6.4" fill="none" stroke="currentColor"
            stroke-width="1.7" stroke-linecap="round"/>
      <path d="M1.6 3.2 A12.8 12.8 0 0 1 18.4 3.2" fill="none" stroke="currentColor"
            stroke-width="1.7" stroke-linecap="round"/>
    </svg>`,
  battery: level => `
    <svg viewBox="0 0 28 14" class="mb-glyph mb-batt" aria-hidden="true">
      <rect x="0.8" y="1.4" width="22" height="11.2" rx="3.2"
            fill="none" stroke="currentColor" stroke-width="1.3" opacity=".55"/>
      <rect x="2.4" y="3" width="${Math.max(2, 18.8 * level).toFixed(1)}" height="8"
            rx="1.8" fill="currentColor"/>
      <path d="M24.6 5.2 v3.6 a2.4 2.4 0 0 0 0-3.6z" fill="currentColor" opacity=".55"/>
    </svg>`
};

const MB_TEXT = {
  en: { about: "About This Person", file: "File", more: "More Info…",
        year: "Year 3", school: "School", aspiring: "Aspiring",
        theme: "Theme", light: "Light Mode", dark: "Dark Mode",
        course: "Course", now: "Now", cvBtn: "Download CV" },
  zh: { about: "关于本人", file: "文件", more: "更多信息…",
        year: "大三", school: "学校", aspiring: "方向",
        theme: "外观", light: "浅色", dark: "深色",
        course: "专业", now: "目前", cvBtn: "下载简历" }
};

const ABOUT = {
  name: "Manhay Ko",
  nameZh: "高文熙",
  sub: "Year 3 at the University of Manchester",
  subZh: "曼彻斯特大学 大三",
  course: "BSc Information Technology Management for Business",
  courseZh: "信息技术管理学（荣誉）学士",
  now: "Product delivery intern at ReOrc / Syfo",
  nowZh: "反曲 ReOrc — Syfo 产品交付实习生",
  aspiring: "AI Product Manager",
  aspiringZh: "AI 产品经理",
  cv: "assets/manhay-ko-cv.pdf"
};

function initMenubar() {
  const L = () => MB_TEXT[lang] || MB_TEXT.en;

  const bar = document.createElement("div");
  bar.className = "menubar";
  bar.innerHTML = `
    <div class="mb-left">
      <button type="button" class="mb-item mb-cat" data-menu="cat"
              aria-haspopup="true">${CAT_GLYPH}</button>
      <button type="button" class="mb-item mb-file" data-menu="file"
              aria-haspopup="true">${L().file}</button>
      <button type="button" class="mb-item mb-theme" data-menu="theme"
              aria-haspopup="true">${L().theme}</button>
    </div>
    <div class="mb-right">
      <span class="mb-stat" id="mb-batt" title="Battery"></span>
      <span class="mb-stat">${MB_ICONS.wifi}</span>
      <span class="mb-clock" id="mb-clock"></span>
    </div>

    <div class="mb-menu" id="mb-menu-cat" hidden>
      <button type="button" class="mb-row" data-act="about">${L().about}</button>
    </div>

    <div class="mb-menu" id="mb-menu-theme" hidden>
      <button type="button" class="mb-row" data-theme="light">
        <span class="mb-check" aria-hidden="true">&#10003;</span>${L().light}
      </button>
      <button type="button" class="mb-row" data-theme="dark">
        <span class="mb-check" aria-hidden="true">&#10003;</span>${L().dark}
      </button>
    </div>

    <div class="mb-menu mb-menu--file" id="mb-menu-file" hidden></div>
  `;
  document.body.appendChild(bar);

  const win = document.createElement("div");
  win.className = "about-win";
  win.id = "about-win";
  win.hidden = true;
  document.body.appendChild(win);

  /* ---------- menus ---------- */

  function markTheme() {
    const t = window.getTheme ? window.getTheme() : "light";
    bar.querySelectorAll("[data-theme]").forEach(b =>
      b.classList.toggle("is-checked", b.dataset.theme === t)
    );
  }

  function closeMenus() {
    bar.querySelectorAll(".mb-menu").forEach(m => (m.hidden = true));
    bar.querySelectorAll(".mb-item").forEach(b => b.classList.remove("is-open"));
  }

  function fillFileMenu() {
    document.getElementById("mb-menu-file").innerHTML = PROJECTS.map(p => `
      <a class="mb-row" href="project.html?p=${p.slug}">
        <span class="mb-dot" style="background:${p.accent}"></span>
        ${lang === "zh" && p.zh ? p.zh.name : p.name}
      </a>`).join("");
  }

  bar.addEventListener("click", e => {
    const item = e.target.closest(".mb-item");
    if (item) {
      const id = "mb-menu-" + item.dataset.menu;
      const menu = document.getElementById(id);
      const wasOpen = !menu.hidden;
      closeMenus();
      if (!wasOpen) {
        if (item.dataset.menu === "file") fillFileMenu();
        if (item.dataset.menu === "theme") markTheme();
        menu.hidden = false;
        menu.style.left = item.getBoundingClientRect().left + "px";
        item.classList.add("is-open");
      }
      return;
    }
    const row = e.target.closest(".mb-row");
    if (!row) return;
    if (row.dataset.act === "about") { closeMenus(); openAbout(); return; }
    if (row.dataset.theme) {
      if (window.setTheme) window.setTheme(row.dataset.theme);
      markTheme();
      closeMenus();
      return;
    }
    closeMenus();
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".menubar")) closeMenus();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeMenus(); closeAbout(); }
  });

  /* ---------- About This Website ---------- */

  function openAbout() {
    const zh = lang === "zh";
    win.innerHTML = `
      <div class="aw-bar">
        <span class="aw-dot aw-close"></span>
        <span class="aw-dot aw-min"></span>
        <span class="aw-dot aw-max"></span>
      </div>
      <div class="aw-body">
        <img class="aw-pfp" src="assets/pfp.jpg" alt="">
        <h2 class="aw-name">${ABOUT.name} <span class="aw-zh">${ABOUT.nameZh}</span></h2>
        <p class="aw-sub">${zh ? ABOUT.subZh : ABOUT.sub}</p>
        <dl class="aw-specs">
          <dt>${L().course}</dt><dd>${zh ? ABOUT.courseZh : ABOUT.course}</dd>
          <dt>${L().now}</dt><dd>${zh ? ABOUT.nowZh : ABOUT.now}</dd>
          <dt>${L().aspiring}</dt><dd>${zh ? ABOUT.aspiringZh : ABOUT.aspiring}</dd>
        </dl>
        <div class="aw-actions">
          <a class="aw-more" href="project.html?p=about">${L().more}</a>
          <a class="aw-more aw-cv" href="${ABOUT.cv}" download>${L().cvBtn}</a>
        </div>
      </div>`;
    win.hidden = false;
    // centre on first open only, so a dragged window stays where it was put
    if (!win.dataset.placed) {
      win.style.left = Math.round((window.innerWidth - 340) / 2) + "px";
      win.style.top = Math.round(window.innerHeight * 0.16) + "px";
      win.dataset.placed = "1";
    }
    win.querySelector(".aw-close").addEventListener("click", closeAbout);
    makeDraggable(win, win.querySelector(".aw-bar"));
  }

  function closeAbout() { win.hidden = true; }

  /* drag by the title bar; pointer events so it survives leaving the window */
  function makeDraggable(el, handle) {
    handle.addEventListener("pointerdown", e => {
      if (e.target.closest(".aw-dot")) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - r.left;
      const dy = e.clientY - r.top;
      handle.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");

      const move = ev => {
        const x = Math.min(Math.max(0, ev.clientX - dx), window.innerWidth - r.width);
        const y = Math.min(Math.max(26, ev.clientY - dy), window.innerHeight - 40);
        el.style.left = x + "px";
        el.style.top = y + "px";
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

  /* ---------- clock + battery ---------- */

  function tick() {
    const d = new Date();
    const el = document.getElementById("mb-clock");
    if (!el) return;
    el.textContent = lang === "zh"
      ? d.toLocaleString("zh-CN", { weekday: "short", month: "numeric", day: "numeric",
                                    hour: "numeric", minute: "2-digit" })
      : d.toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short" })
        + "  " + d.toLocaleString("en-US", { hour: "numeric", minute: "2-digit" });
  }
  tick();
  setInterval(tick, 15000);

  const battEl = document.getElementById("mb-batt");
  function paintBattery(level) { battEl.innerHTML = MB_ICONS.battery(level); }
  paintBattery(0.82);
  if (navigator.getBattery) {
    navigator.getBattery().then(b => {
      paintBattery(b.level);
      b.addEventListener("levelchange", () => paintBattery(b.level));
    }).catch(() => {});
  }

  // called by render() when the language flips
  window.refreshMenubar = () => {
    bar.querySelector(".mb-file").textContent = L().file;
    bar.querySelector('[data-act="about"]').textContent = L().about;
    bar.querySelector(".mb-theme").textContent = L().theme;
    bar.querySelector('[data-theme="light"]').lastChild.textContent = L().light;
    bar.querySelector('[data-theme="dark"]').lastChild.textContent = L().dark;
    markTheme();
    if (!document.getElementById("mb-menu-file").hidden) fillFileMenu();
    if (!win.hidden) openAbout();
    tick();
  };
}
