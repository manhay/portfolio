/* Reads content.md and turns it into the PROJECTS array the pages render.
   The markdown file is the single source of truth for every word on the site;
   nothing here needs editing to change copy. */

async function loadProjects() {
  // Served over http: read the file directly, so a save shows up on refresh.
  try {
    const res = await fetch("content.md?t=" + Date.now());
    if (res.ok) return parseContent(await res.text());
  } catch (e) {
    /* file:// blocks fetch - fall through to the baked copy */
  }
  // Opened straight off the disk: use the copy baked by build-content.py.
  if (window.CONTENT_MD) return parseContent(window.CONTENT_MD);
  throw new Error("NO_CONTENT");
}

function parseContent(text) {
  const src = text.replace(/<!--[\s\S]*?-->/g, "");        // drop the how-to comment
  const lines = src.split("\n");

  const projects = [];
  let proj = null, lang = null, key = null, buf = [];

  const flush = () => {
    if (!proj || !key) return;
    const target = lang === "zh" ? (proj.zh = proj.zh || {}) : proj;

    if (key === "blurb") {
      // blank lines separate paragraphs
      const paras = buf.join("\n").split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
      if (paras.length) target.blurb = paras;

    } else if (key === "shots") {
      const rows = buf.map(l => l.replace(/^-\s*/, "").trim()).filter(Boolean);
      if (lang === "zh") {
        // Chinese only overrides the caption; the images come from English
        target.shots = rows.map(r => (r.includes("|") ? r.split("|").pop() : r).trim());
      } else {
        target.shots = rows.map(r => {
          if (!r.includes("|")) return r;                   // plain placeholder caption
          const [left, ...rest] = r.split("|");
          const cap = rest.join("|").trim();
          const imgs = left.split("+").map(s => s.trim()).filter(Boolean);
          return imgs.length > 1 ? { imgs, cap } : { img: imgs[0], cap };
        });
      }

    } else if (key === "updates") {
      const rows = buf.map(l => l.replace(/^-\s*/, "").trim()).filter(Boolean);
      target.updates = rows.map(r => {
        const i = r.indexOf("|");
        return i === -1
          ? { date: "", body: r }
          : { date: r.slice(0, i).trim(), body: r.slice(i + 1).trim() };
      });
    }
    key = null;
    buf = [];
  };

  for (const raw of lines) {
    const line = raw.replace(/\s+$/, "");

    // # slug — a new project
    let m = line.match(/^#\s+([a-z0-9-]+)\s*$/i);
    if (m) {
      flush();
      proj = { slug: m[1], shots: [], updates: [], blurb: [], meta: [], demo: null };
      projects.push(proj);
      lang = "en";
      continue;
    }
    if (!proj) continue;

    // ## en / ## zh
    m = line.match(/^##\s+(en|zh)\s*$/i);
    if (m) { flush(); lang = m[1].toLowerCase(); continue; }

    // inside a multi-line block, keep collecting until the next key
    if (key && !/^[a-z]+:/i.test(line)) { buf.push(line); continue; }

    m = line.match(/^([a-z]+):\s*(.*)$/i);
    if (!m) continue;
    const k = m[1].toLowerCase();
    const v = m[2].trim();

    if (k === "blurb" || k === "shots" || k === "updates") { flush(); key = k; buf = []; continue; }
    flush();

    const target = lang === "zh" ? (proj.zh = proj.zh || {}) : proj;

    if (k === "accent") {
      const [a, b] = v.split("/").map(s => s.trim());
      proj.accent = a || "#888";
      proj.accentDark = b || a || "#888";
    } else if (k === "glyph") {
      proj.glyph = v;
    } else if (k === "user") {
      proj.isUser = /^(yes|true)$/i.test(v);
    } else if (k === "meta") {
      target.meta = v.split(",").map(s => s.trim()).filter(Boolean);
    } else if (k === "demo") {
      if (/^none$/i.test(v)) { if (lang === "en") proj.demo = null; }
      else {
        const parts = v.split("|").map(s => s.trim());
        if (lang === "zh") target.demo = { label: parts[0] || "", note: parts[1] || "" };
        else proj.demo = { kind: parts[0] || "live", label: parts[1] || "", file: parts[2] || "#", note: parts[3] || "" };
      }
    } else {
      target[k] = v;                                        // name, kind, tagline
    }
  }
  flush();

  // a project with no name would render as a blank tile - drop it and say so
  const bad = projects.filter(p => !p.name);
  if (bad.length) console.warn("content.md: no English name for", bad.map(p => p.slug).join(", "));
  return projects.filter(p => p.name);
}

/* If the file is missing or malformed, say so on the page rather than
   leaving a blank desktop with the reason buried in the console. */
function contentError(err) {
  const local = location.protocol === "file:";
  const msg = err.message === "NO_CONTENT"
    ? (local
        ? "Opened from the disk and no baked copy was found. Either run  python3 build-content.py  once, or view the site through the local server."
        : "content.md could not be read. Check the file is next to index.html.")
    : "content.md could not be parsed \u2014 " + err.message +
      "  (check the last thing you edited)";

  const box = document.createElement("div");
  box.style.cssText =
    "position:fixed;inset:auto 16px 16px 16px;z-index:99;padding:14px 16px;border-radius:12px;" +
    "background:#b4231f;color:#fff;font:14px/1.5 -apple-system,system-ui,sans-serif;" +
    "box-shadow:0 12px 30px rgba(0,0,0,.3)";
  box.textContent = msg;
  document.body.appendChild(box);
  console.error(err);
}
