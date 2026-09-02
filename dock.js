/* Dock, notifications and the bin gag. Data lives here; index.html wires it up. */

const DOCK_APPS = [
  { id: "translate", label: "Translate", zhLabel: "翻译" },
  { id: "mail",      label: "Mail",      zhLabel: "邮件" },
  { id: "notes",     label: "Notes",     zhLabel: "备忘录" },
  { id: "linkedin",  label: "LinkedIn",  zhLabel: "领英",
    url: "https://www.linkedin.com/in/manhayko" },
  { id: "github",    label: "GitHub",    zhLabel: "GitHub",
    url: "https://github.com/manhay" },
  { id: "instagram", label: "Instagram", zhLabel: "Instagram",
    url: "https://www.instagram.com/yololmolol/" },
  { id: "wechat",    label: "WeChat",    zhLabel: "微信" },
  { id: "bin",       label: "Bin",       zhLabel: "废纸篓" }
];

const CONTACT = {
  personal: "manhayko@gmail.com",
  school:   "manhay.ko@student.manchester.ac.uk"
};

/* ---------- icons: Apple-style rounded tiles ---------- */

const ICONS = {
  mail: `
    <svg viewBox="0 0 60 60" class="app-svg" aria-hidden="true">
      <defs><linearGradient id="i-ml" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#69c0ff"/><stop offset="100%" stop-color="#1f7ae0"/>
      </linearGradient></defs>
      <rect x="1" y="1" width="58" height="58" rx="14" fill="url(#i-ml)"/>
      <rect x="1.5" y="1.5" width="57" height="28" rx="13" fill="#fff" opacity=".16"/>
      <rect x="12" y="19" width="36" height="24" rx="4" fill="#fff"/>
      <path d="M13.5 21.5 L30 33 L46.5 21.5" fill="none" stroke="#1f7ae0"
            stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  linkedin: `
    <svg viewBox="0 0 60 60" class="app-svg" aria-hidden="true">
      <rect x="1" y="1" width="58" height="58" rx="14" fill="#0a66c2"/>
      <rect x="1.5" y="1.5" width="57" height="28" rx="13" fill="#fff" opacity=".14"/>
      <circle cx="19" cy="19.5" r="3.6" fill="#fff"/>
      <rect x="15.6" y="26" width="6.8" height="19" fill="#fff"/>
      <path d="M27 26 h6.5 v2.6 a7.4 7.4 0 0 1 12.9 5.2 V45 h-6.8 V35.2
               a3.4 3.4 0 0 0-6.8 0 V45 H27 z" fill="#fff"/>
    </svg>`,

  instagram: `
    <svg viewBox="0 0 60 60" class="app-svg" aria-hidden="true">
      <defs><linearGradient id="i-ig" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%"  stop-color="#ffd776"/><stop offset="28%" stop-color="#f58529"/>
        <stop offset="58%" stop-color="#dd2a7b"/><stop offset="100%" stop-color="#8134af"/>
      </linearGradient></defs>
      <rect x="1" y="1" width="58" height="58" rx="14" fill="url(#i-ig)"/>
      <rect x="15" y="15" width="30" height="30" rx="9" fill="none" stroke="#fff" stroke-width="3.2"/>
      <circle cx="30" cy="30" r="7.4" fill="none" stroke="#fff" stroke-width="3.2"/>
      <circle cx="39.4" cy="20.8" r="2.1" fill="#fff"/>
    </svg>`,

  wechat: `
    <svg viewBox="0 0 60 60" class="app-svg" aria-hidden="true">
      <defs><linearGradient id="i-wc" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4ee07f"/><stop offset="100%" stop-color="#07b155"/>
      </linearGradient></defs>
      <rect x="1" y="1" width="58" height="58" rx="14" fill="url(#i-wc)"/>
      <rect x="1.5" y="1.5" width="57" height="28" rx="13" fill="#fff" opacity=".16"/>
      <path d="M24 14c-7.7 0-14 5.2-14 11.6 0 3.6 2 6.8 5.2 8.9l-1.3 4.2 4.8-2.5
               c1.7.5 3.5.8 5.3.8h1.1a10 10 0 0 1-.3-2.4c0-6 6-10.9 13.4-10.9h1
               C38.1 18.6 31.7 14 24 14z" fill="#fff"/>
      <path d="M50 34.6C50 29.3 44.8 25 38.4 25S26.8 29.3 26.8 34.6s5.2 9.6 11.6 9.6
               c1.4 0 2.8-.2 4.1-.6l4.1 2.2-1.1-3.5c2.8-1.8 4.5-4.5 4.5-7.7z" fill="#fff"/>
      <circle cx="19.4" cy="22.4" r="1.8" fill="#07b155"/>
      <circle cx="28.6" cy="22.4" r="1.8" fill="#07b155"/>
      <circle cx="34.4" cy="32.4" r="1.5" fill="#07b155"/>
      <circle cx="42.4" cy="32.4" r="1.5" fill="#07b155"/>
    </svg>`,

  notes: `
    <svg viewBox="0 0 60 60" class="app-svg" aria-hidden="true">
      <defs><linearGradient id="i-nt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff0b3"/><stop offset="100%" stop-color="#fcd63f"/>
      </linearGradient></defs>
      <rect x="1" y="1" width="58" height="58" rx="14" fill="#fdfdfb"/>
      <path d="M1 15 A14 14 0 0 1 15 1 h30 a14 14 0 0 1 14 14 v2 H1z" fill="url(#i-nt)"/>
      <g stroke="#d9d9d2" stroke-width="2" stroke-linecap="round">
        <path d="M11 27 h38"/><path d="M11 35 h38"/>
        <path d="M11 43 h38"/><path d="M11 51 h22"/>
      </g>
    </svg>`,

  github: `
    <svg viewBox="0 0 60 60" class="app-svg" aria-hidden="true">
      <defs><linearGradient id="i-gh" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3a424e"/><stop offset="100%" stop-color="#1b2027"/>
      </linearGradient></defs>
      <rect x="1" y="1" width="58" height="58" rx="14" fill="url(#i-gh)"/>
      <rect x="1.5" y="1.5" width="57" height="27" rx="13" fill="#fff" opacity=".07"/>
      <g transform="translate(12 12) scale(1.5)">
        <path fill="#ffffff" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385
          .6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61
          C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236
          1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93
          0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23
          .96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23
          .645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92
          .42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57
          C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </g>
    </svg>`,

  bin: `
    <svg viewBox="0 0 60 60" class="app-svg" aria-hidden="true">
      <path d="M9 14 h42 l-3.6 39.4a4.6 4.6 0 0 1-4.6 4.2H17.2a4.6 4.6 0 0 1-4.6-4.2z"
            fill="#e6eaef" fill-opacity=".98" stroke="#8a939f" stroke-width="2.1"
            stroke-linejoin="round"/>
      <path d="M9 14 h42 l-.7 7.6H9.7z" fill="#fbfcfd"/>
      <path d="M23 26 v24 M30 26 v25 M37 26 v24" stroke="#8a939f" stroke-width="2.1"
            stroke-linecap="round" opacity=".7"/>
    </svg>`
};

/* crumpled paper + cat paw, used by the bin */
const PAPER_SVG = `
  <svg viewBox="0 0 46 46" width="30" height="30" aria-hidden="true">
    <path d="M8 16 L18 6 L31 9 L40 20 L36 33 L23 41 L11 34 L6 25 Z"
          fill="#f2f2ef" stroke="#b9b9b3" stroke-width="2" stroke-linejoin="round"/>
    <path d="M18 6 L21 19 L8 16 M21 19 L40 20 M21 19 L23 41 M21 19 L11 34"
          fill="none" stroke="#cfcfc8" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`;

const PAW_SVG = `
  <svg viewBox="0 0 44 96" width="44" height="96" aria-hidden="true">
    <g fill="#111317">
      <!-- leg, with fur tufts down each side -->
      <path d="M9 30 L3.5 41 L9 44 L3 55 L9 58 L3.5 69 L9 72 L9 96
               L35 96 L35 72 L40.5 69 L35 58 L41 55 L35 44 L40.5 41 L35 30 Z"/>
      <!-- toes -->
      <ellipse cx="6.6"  cy="17.5" rx="6"   ry="7.4"/>
      <ellipse cx="16.6" cy="9.6"  rx="6.4" ry="7.8"/>
      <ellipse cx="27.4" cy="9.6"  rx="6.4" ry="7.8"/>
      <ellipse cx="37.4" cy="17.5" rx="6"   ry="7.4"/>
      <!-- main pad -->
      <ellipse cx="22" cy="33" rx="17.5" ry="15"/>
    </g>
    <g fill="#ffffff">
      <ellipse cx="6.6"  cy="17.5" rx="3.3" ry="4.2"/>
      <ellipse cx="16.6" cy="9.8"  rx="3.6" ry="4.4"/>
      <ellipse cx="27.4" cy="9.8"  rx="3.6" ry="4.4"/>
      <ellipse cx="37.4" cy="17.5" rx="3.3" ry="4.2"/>
      <!-- central bean -->
      <path d="M22 21.5c-5.2 0-9.4 3.6-9.4 8.2 0 2.4 1.1 4.3 2.9 6.2
               2 2.2 4.1 4.2 6.5 4.2s4.5-2 6.5-4.2c1.8-1.9 2.9-3.8 2.9-6.2
               0-4.6-4.2-8.2-9.4-8.2z"/>
    </g>
  </svg>`;


/* The translate tile reflects the active language: the live glyph is set in
   the page's own display face and weighted up, the other is left light.
   Weight only - never size - so neither glyph outgrows the tile. */
function translateIcon(lang) {
  const en = lang === "en";
  return `
    <svg viewBox="0 0 60 60" class="app-svg" aria-hidden="true">
      <defs><linearGradient id="i-tr" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stop-color="#63b3ff"/><stop offset="100%" stop-color="#2563d6"/>
      </linearGradient></defs>
      <rect x="1" y="1" width="58" height="58" rx="14" fill="url(#i-tr)"/>
      <rect x="1.5" y="1.5" width="57" height="27" rx="13" fill="#fff" opacity=".15"/>
      <text x="19" y="31" text-anchor="middle"
            font-family="PingFang SC, Hiragino Sans GB, Heiti SC, sans-serif"
            font-size="21" font-weight="${en ? 400 : 700}"
            fill="#fff" fill-opacity="${en ? .68 : 1}">文</text>
      <path d="M15 39 h13" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
      <text x="41" y="49" text-anchor="middle"
            font-family="Ark Pixel, ui-monospace, monospace"
            font-size="23.2" font-weight="${en ? 700 : 400}"
            fill="#fff" fill-opacity="${en ? 1 : .68}">A</text>
    </svg>`;
}
