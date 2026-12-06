// ─────────────────────────────────────────────────────────────
// Cover illustrations for project cards. A project picks one with
// `graphic: "<name>"` in projects.js. Colours come from the CSS
// classes .g-* in styles.css, so they follow light and dark mode.
// ─────────────────────────────────────────────────────────────

const svg = (label, body) =>
  `<svg viewBox="0 0 320 180" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// A simple standing person: head + rounded body.
const person = (x, y, cls) => `
  <circle cx="${x}" cy="${y}" r="9" class="${cls}"/>
  <rect x="${x - 11}" y="${y + 12}" width="22" height="32" rx="10" class="${cls}"/>`;

const lines = (x, y, widths, gap = 7) =>
  widths.map((w, i) => `<rect x="${x}" y="${y + i * gap}" width="${w}" height="3" rx="1.5" class="g-faint"/>`).join("");

const GRAPHICS = {
  // A fictional online help-queue screen, with the viewer's own place highlighted.
  queue: svg("An online lab help queue showing a student in third place", `
    <rect x="30" y="16" width="260" height="154" rx="10" class="g-paper g-outline"/>
    <rect x="30" y="16" width="260" height="26" rx="10" class="g-ink"/>
    <rect x="30" y="32" width="260" height="10" class="g-ink"/>
    <circle cx="44" cy="29" r="3" class="g-paper-dim"/><circle cx="54" cy="29" r="3" class="g-paper-dim"/><circle cx="64" cy="29" r="3" class="g-paper-dim"/>
    <text x="160" y="33" class="g-text-inv" text-anchor="middle">Lab help queue</text>
    <text x="44" y="60" class="g-text-muted">4 waiting · avg wait 6 min</text>
    <rect x="44" y="68" width="232" height="22" rx="6" class="g-faint-fill"/>
    <text x="56" y="83" class="g-text">#1</text>
    <rect x="80" y="77" width="96" height="4" rx="2" class="g-faint"/>
    <text x="236" y="83" class="g-text-muted" text-anchor="end">TB101</text>
    <circle cx="260" cy="79" r="4" class="g-accent"/>
    <rect x="44" y="94" width="232" height="22" rx="6" class="g-faint-fill"/>
    <text x="56" y="109" class="g-text">#2</text>
    <rect x="80" y="103" width="72" height="4" rx="2" class="g-faint"/>
    <text x="236" y="109" class="g-text-muted" text-anchor="end">TB201</text>
    <circle cx="260" cy="105" r="4" class="g-ink-soft"/>
    <rect x="44" y="120" width="232" height="22" rx="6" class="g-warm"/>
    <text x="56" y="135" class="g-text-dark">#3</text>
    <rect x="80" y="129" width="84" height="4" rx="2" class="g-on-warm"/>
    <text x="236" y="135" class="g-text-dark" text-anchor="end">TB102 · You</text>
    <circle cx="260" cy="131" r="4" class="g-paper"/>
    <rect x="44" y="148" width="232" height="14" rx="7" class="g-accent"/>
    <text x="160" y="158" class="g-text-on g-small" text-anchor="middle">Leave queue</text>
  `),

  // A post being written, with names, locations and organizations flagged and a meter showing how much is shared.
  privacy: svg("A social media post with a name, location and organization highlighted and a meter showing a high amount of personal information", `
    <rect x="20" y="26" width="178" height="130" rx="10" class="g-paper g-outline"/>
    <circle cx="38" cy="44" r="9" class="g-ink-soft"/>
    <rect x="54" y="38" width="52" height="5" rx="2.5" class="g-ink-soft"/>
    <rect x="54" y="47" width="32" height="4" rx="2" class="g-faint"/>

    <rect x="32" y="66" width="56" height="5" rx="2.5" class="g-faint"/>
    <rect x="92" y="61" width="40" height="15" rx="7.5" class="g-warm"/>
    <text x="112" y="71.5" class="g-tiny" text-anchor="middle">Name</text>
    <rect x="32" y="83" width="52" height="15" rx="7.5" class="g-coral"/>
    <text x="58" y="93.5" class="g-tiny" text-anchor="middle">Location</text>
    <rect x="88" y="88" width="70" height="5" rx="2.5" class="g-faint"/>
    <rect x="32" y="110" width="70" height="5" rx="2.5" class="g-faint"/>
    <rect x="106" y="105" width="64" height="15" rx="7.5" class="g-warm"/>
    <text x="138" y="115.5" class="g-tiny" text-anchor="middle">Organization</text>
    <rect x="144" y="132" width="42" height="16" rx="8" class="g-accent"/>
    <text x="165" y="143" class="g-text-on g-small" text-anchor="middle">Post</text>

    <path d="M214 120 A44 44 0 0 1 302 120" class="g-arc-bg"/>
    <path d="M214 120 A44 44 0 0 1 289.1 88.9" class="g-arc"/>
    <line x1="258" y1="120" x2="280.6" y2="97.4" class="g-needle"/>
    <circle cx="258" cy="120" r="5" class="g-ink"/>
    <text x="258" y="142" class="g-text-muted" text-anchor="middle">Personal info shared</text>
    <text x="258" y="156" class="g-text" text-anchor="middle">High</text>
    <path d="M296 34 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z" class="g-warm"/>
  `),

  // A shelf of notebooks with one checked out on a short loan.
  library: svg("A shelf of class notes with one notebook checked out on a short loan", `
    <rect x="28" y="84" width="170" height="6" rx="2" class="g-ink"/>
    <rect x="28" y="148" width="170" height="6" rx="2" class="g-ink"/>
    <rect x="40" y="42" width="18" height="42" rx="2" class="g-accent"/>
    <rect x="61" y="34" width="22" height="50" rx="2" class="g-warm"/>
    <rect x="86" y="46" width="16" height="38" rx="2" class="g-coral"/>
    <rect x="105" y="38" width="20" height="46" rx="2" class="g-paper g-outline-dash"/>
    <rect x="128" y="44" width="18" height="40" rx="2" class="g-accent"/>
    <rect x="149" y="36" width="22" height="48" rx="2" class="g-ink-soft"/>
    <rect x="40" y="104" width="22" height="44" rx="2" class="g-coral"/>
    <rect x="65" y="110" width="16" height="38" rx="2" class="g-accent"/>
    <rect x="84" y="100" width="20" height="48" rx="2" class="g-warm"/>
    <rect x="107" y="108" width="18" height="40" rx="2" class="g-ink-soft"/>
    <rect x="128" y="102" width="22" height="46" rx="2" class="g-accent"/>
    <path d="M153 110 l18 -6 l12 40 l-18 6z" class="g-warm"/>

    <g transform="rotate(-10 248 96)">
      <rect x="216" y="48" width="64" height="86" rx="4" class="g-paper g-outline"/>
      <rect x="216" y="48" width="9" height="86" rx="3" class="g-coral"/>
      ${lines(232, 66, [38, 32, 40, 26, 36, 30, 22])}
    </g>
    <path d="M276 52 q14 -6 20 4" class="g-stroke"/>
    <rect x="270" y="58" width="44" height="40" rx="6" class="g-accent"/>
    <circle cx="279" cy="66" r="2.5" class="g-paper"/>
    <text x="292" y="80" class="g-text-on" text-anchor="middle">Due</text>
    <text x="292" y="92" class="g-text-on" text-anchor="middle">48h</text>
  `),

  // A guidebook with a checklist and a protective shield, under a graduation cap.
  guide: svg("An open guidebook with a checklist and a shield for responsible AI in higher education", `
    <path d="M60 52 q50 -12 100 4 q50 -16 100 -4 v92 q-50 -12 -100 4 q-50 -16 -100 -4z" class="g-paper g-outline"/>
    <line x1="160" y1="56" x2="160" y2="148" class="g-stroke-soft"/>
    ${[70, 92, 114].map((y) => `
      <rect x="76" y="${y}" width="12" height="12" rx="3" class="g-accent"/>
      <path d="M79 ${y + 6} l3 3 l5 -6" class="g-check"/>
      <rect x="94" y="${y + 4}" width="${y === 92 ? 38 : 50}" height="4" rx="2" class="g-faint"/>`).join("")}
    <path d="M210 66 l28 10 v20 c0 20 -14 30 -28 36 c-14 -6 -28 -16 -28 -36 v-20z" class="g-accent"/>
    <text x="210" y="106" class="g-text-on g-big" text-anchor="middle">AI</text>
    <path d="M236 30 l34 -12 l34 12 l-34 12z" class="g-ink"/>
    <path d="M250 36 v12 q20 10 40 0 v-12" class="g-ink"/>
    <line x1="304" y1="30" x2="304" y2="50" class="g-stroke"/>
    <circle cx="304" cy="52" r="3" class="g-warm"/>
    <path d="M40 34 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z" class="g-warm"/>
  `),

  // Training manuals feeding an AI assistant that answers in a chat.
  assistant: svg("Training manuals feeding an AI assistant that answers questions in a chat", `
    <rect x="34" y="58" width="58" height="76" rx="4" class="g-paper g-outline"/>
    <rect x="28" y="52" width="58" height="76" rx="4" class="g-paper g-outline"/>
    <rect x="22" y="46" width="58" height="76" rx="4" class="g-paper g-outline"/>
    <rect x="22" y="46" width="58" height="14" rx="4" class="g-ink-soft"/>
    ${lines(30, 70, [40, 34, 42, 28, 38, 30, 36])}
    <text x="51" y="146" class="g-text" text-anchor="middle">Manuals</text>

    <path d="M96 90 h30" class="g-stroke-dash"/>
    <circle cx="146" cy="90" r="20" class="g-accent"/>
    <path d="M146 76 l3.5 9.5 l9.5 3.5 l-9.5 3.5 l-3.5 9.5 l-3.5 -9.5 l-9.5 -3.5 l9.5 -3.5z" class="g-paper"/>
    <path d="M166 90 h22" class="g-stroke-dash"/>

    <rect x="196" y="26" width="108" height="130" rx="10" class="g-paper g-outline"/>
    <rect x="236" y="40" width="58" height="20" rx="8" class="g-ink-soft"/>
    <rect x="244" y="48" width="40" height="4" rx="2" class="g-paper"/>
    <rect x="206" y="70" width="80" height="52" rx="8" class="g-accent-soft-fill"/>
    ${lines(214, 80, [62, 54, 64, 40], 8)}
    <rect x="214" y="110" width="30" height="8" rx="4" class="g-warm"/>
    <text x="229" y="116.5" class="g-tiny" text-anchor="middle">p.12</text>
    <rect x="206" y="132" width="88" height="14" rx="7" class="g-faint-fill"/>
  `),
};

const graphic = (name) => GRAPHICS[name] || "";
