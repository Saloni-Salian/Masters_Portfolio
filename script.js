const initials = (title) =>
  title.replace(/[^\p{L}\s]/gu, " ").split(/\s+/)
    .filter((w) => w && !/^(a|an|the|of|for|and|to|in)$/i.test(w))
    .slice(0, 2).map((w) => w[0]).join("").toUpperCase();

const cover = (p) => {
  if (p.cover) return `<img class="card-cover" src="${esc(p.cover)}" alt="">`;
  if (graphic(p.graphic)) return `<div class="card-cover has-graphic">${graphic(p.graphic)}</div>`;
  return `<div class="card-cover" aria-hidden="true">${esc(initials(p.title))}</div>`;
};

// Links still holding a [placeholder] URL are left off the page until filled in.
const readyLinks = (p) => p.links.filter((l) => !l.url.includes("["));

// "Label: text" result items with a one- or two-word label show it in bold.
const resultItem = (r) => {
  const m = r.match(/^([A-Z][\w-]*(?: [\w-]+)?):\s(.*)$/s);
  return m ? `<li><strong>${esc(m[1])}:</strong> ${esc(m[2])}</li>` : `<li>${esc(r)}</li>`;
};

// Text with blank lines ("\n\n") becomes separate paragraphs.
const paras = (text) => text.split(/\n\s*\n/).map((para) => `<p>${esc(para)}</p>`).join("");

const awardBadge = (p) => (p.award ? `<span class="award">★ ${esc(p.award)}</span>` : "");

// ── Filters + grid ─────────────────────────────────────
let activeFilter = "All";

function renderFilters() {
  // Filters only appear once some type has more than one project to filter.
  const counts = PROJECTS.reduce((c, p) => ({ ...c, [p.type]: (c[p.type] || 0) + 1 }), {});
  const types = Object.values(counts).some((n) => n > 1) ? ["All", ...Object.keys(counts)] : [];
  $("#filters").innerHTML = types
    .map((t) => `<button class="filter" role="tab" aria-selected="${t === activeFilter}" data-type="${esc(t)}">${esc(t)}</button>`)
    .join("");
}

function renderGrid() {
  const list = activeFilter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === activeFilter);
  $("#project-grid").innerHTML = list
    .map(
      (p) => `
      <button class="card" data-id="${esc(p.id)}" aria-label="Open details for ${esc(p.title)}">
        ${cover(p)}
        <div class="card-body">
          <div class="card-meta"><span class="type">${esc(p.type)}</span><span>${esc(p.term)}</span>${awardBadge(p)}</div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          ${chips(p.tags)}
        </div>
      </button>`
    )
    .join("");
}

$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  activeFilter = btn.dataset.type;
  renderFilters();
  renderGrid();
});

// ── Writing ────────────────────────────────────────────
let activeTopic = "All";

function renderPosts() {
  // Topic filters only appear once there is more than one essay to filter.
  const topics = POSTS.length > 1 ? ["All", ...new Set(POSTS.flatMap((p) => p.tags))] : [];
  $("#post-filters").innerHTML = topics
    .map((t) => `<button class="filter" role="tab" aria-selected="${t === activeTopic}" data-topic="${esc(t)}">${esc(t)}</button>`)
    .join("");
  const list = activeTopic === "All" ? POSTS : POSTS.filter((p) => p.tags.includes(activeTopic));
  $("#post-list").innerHTML = list
    .map(
      (p) => `
      <a class="post-row" href="post.html?id=${encodeURIComponent(p.id)}">
        <div class="post-meta">
          ${p.date ? `<span>${esc(p.date)}</span>` : ""}<span>${readingTime(p)}</span>
          ${p.status === "draft" ? `<span class="badge">Draft</span>` : ""}
        </div>
        <div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.dek || excerpt(p))}</p>
          ${chips(p.tags)}
        </div>
        <span class="post-arrow" aria-hidden="true">→</span>
      </a>`
    )
    .join("");
}

$("#post-filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  activeTopic = btn.dataset.topic;
  renderPosts();
});

// ── Featured project spotlight ─────────────────────────
function renderSpotlight() {
  const f = PROJECTS.find((p) => p.featured);
  if (!f) return $("#spotlight").remove();
  $("#spotlight").innerHTML = `
    <div>
      <p class="eyebrow">Featured project · ${esc(f.term)}</p>
      <h2>${esc(f.title)}</h2>
      <p style="color:var(--muted)">${esc(f.summary)}</p>
      <div class="hero-actions" style="margin-top:24px">
        <button class="btn btn-primary" data-id="${esc(f.id)}" style="border:0;cursor:pointer">Read the case study</button>
        ${readyLinks(f)[0] ? `<a class="btn btn-ghost" href="${esc(readyLinks(f)[0].url)}" target="_blank" rel="noopener">${esc(readyLinks(f)[0].label)}</a>` : ""}
      </div>
    </div>
    ${f.connection ? `<blockquote>${esc(f.connection)}</blockquote>` : ""}`;
}

// ── Detail dialog ──────────────────────────────────────
const dialog = $("#project-dialog");

function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  $("#dialog-body").innerHTML = `
    <div class="card-meta"><span class="type">${esc(p.type)}</span><span>${esc(p.term)}</span><span>· ${esc(p.course)}</span>${awardBadge(p)}</div>
    <h2 id="dialog-title">${esc(p.title)}</h2>
    ${cover(p)}
    <h3>Problem</h3><p>${esc(p.problem)}</p>
    <h3>Approach</h3>${paras(p.approach)}
    ${p.results ? `<h3>Results</h3><ul class="results">${p.results.map(resultItem).join("")}</ul>` : ""}
    ${p.contributions ? `<h3>Individual contribution</h3><ul class="results">${p.contributions.map(resultItem).join("")}</ul>` : ""}
    <h3>What I learned</h3>${paras(p.learned)}
    ${p.connection ? `<h3>Connection to my research interests</h3><p>${esc(p.connection)}</p>` : ""}
    <h3>Tools</h3>${chips(p.tags)}
    <div class="dialog-links">
      ${readyLinks(p).map((l, i) => `<a class="btn ${i ? "btn-ghost" : "btn-primary"}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}
    </div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
  history.replaceState(null, "", `#${id}`);
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-id]");
  if (trigger) openProject(trigger.dataset.id);
});
$(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => history.replaceState(null, "", "#projects"));

// ── About ──────────────────────────────────────────────
$("#skills").outerHTML = `<div id="skills" class="skill-groups">${Object.entries(SKILLS)
  .map(([group, items]) => `<div class="skill-group"><h4>${esc(group)}</h4>${chips(items)}</div>`)
  .join("")}</div>`;

renderFilters();
renderGrid();
renderSpotlight();
renderPosts();

// Deep link: /#project-2 opens that project directly
const hashId = location.hash.slice(1);
if (PROJECTS.some((p) => p.id === hashId)) openProject(hashId);
