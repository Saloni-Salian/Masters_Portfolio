// Renders one essay from posts.js, chosen by ?id= in the URL.

// Escapes text and turns ==word== into a highlight.
const inline = (text) => esc(text).replace(/==(.+?)==/g, "<mark>$1</mark>");

// Turns the body blocks described in posts.js into HTML.
function renderBody(blocks) {
  let html = "";
  let list = [];
  let listTag = "";
  // "Term: text" items show the term in bold; the text itself is unchanged.
  const item = (text) => {
    const m = text.match(/^([^:]{1,48}):\s(.*)$/s);
    return m ? `<li><strong>${inline(m[1])}:</strong> ${inline(m[2])}</li>` : `<li>${inline(text)}</li>`;
  };
  const flushList = () => {
    if (list.length) html += `<${listTag}>${list.map(item).join("")}</${listTag}>`;
    list = [];
  };
  let profiles = [];
  const flushProfiles = () => {
    if (profiles.length) {
      html += `<div class="profiles">${profiles.map(({ name, text }, i) => `
        <article class="profile profile-${i % 3}">
          <span class="profile-avatar" aria-hidden="true">${esc(name.charAt(0))}</span>
          <p>${inline(text)}</p>
        </article>`).join("")}</div>`;
    }
    profiles = [];
  };
  for (const b of blocks) {
    const profile = b.match(/^PROFILE:\s*([^|]+?)\s*\|\s*(.*)$/s);
    if (profile) { flushList(); profiles.push({ name: profile[1], text: profile[2] }); continue; }
    flushProfiles();
    const ordered = b.match(/^\d+\.\s(.*)$/s);
    const tag = b.startsWith("- ") ? "ul" : ordered ? "ol" : "";
    if (tag) {
      if (tag !== listTag) flushList();
      listTag = tag;
      list.push(ordered ? ordered[1] : b.slice(2));
      continue;
    }
    flushList();
    if (b.startsWith("## ")) html += `<h2>${esc(b.slice(3))}</h2>`;
    else if (b.startsWith("> ")) html += `<blockquote>${inline(b.slice(2))}</blockquote>`;
    else if (b.startsWith("NOTE:")) html += `<p class="writing-note">${esc(b.slice(5).trim())}</p>`;
    else html += `<p>${inline(b)}</p>`;
  }
  flushList();
  flushProfiles();
  return html;
}

const id = new URLSearchParams(location.search).get("id");
const index = POSTS.findIndex((p) => p.id === id);
const post = POSTS[index];

if (!post) {
  $("#article").innerHTML = `
    <a class="back" href="index.html#writing">← All writing</a>
    <h1>Essay not found</h1>
    <p class="dek">This essay may have been moved or renamed.</p>`;
} else {
  document.title = `${post.title} — Saloni Salian`;
  const prev = POSTS[index - 1];
  const next = POSTS[index + 1];
  const navLink = (p, label, cls) =>
    p ? `<a class="${cls}" href="post.html?id=${encodeURIComponent(p.id)}"><span>${label}</span>${esc(p.title)}</a>` : "";

  $("#article").innerHTML = `
    <a class="back" href="index.html#writing">← All writing</a>
    ${post.status === "draft" ? `<p class="draft-banner">This essay is a draft and may still change.</p>` : ""}
    <h1>${esc(post.title)}</h1>
    ${post.dek ? `<p class="dek">${esc(post.dek)}</p>` : ""}
    <div class="post-meta">
      ${post.date ? `<span>${esc(post.date)}</span><span>·</span>` : ""}<span>${readingTime(post)}</span>
      ${chips(post.tags)}
    </div>
    <div class="article-body">${renderBody(post.body)}</div>
    ${post.references?.length ? `
      <section class="references">
        <h2>References</h2>
        <ol>${post.references.map((r) => `<li>${esc(r)}</li>`).join("")}</ol>
      </section>` : ""}
    <nav class="post-nav" aria-label="More essays">
      ${navLink(prev, "← Previous", "prev")}
      ${navLink(next, "Next →", "next")}
    </nav>`;
}
