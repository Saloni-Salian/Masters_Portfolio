// Shared by every page: helpers, mobile nav, theme toggle, footer year.

const $ = (sel) => document.querySelector(sel);

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const chips = (items) => `<ul class="chips">${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

// Writing notes ("NOTE: …") are left out of the count.
const readingTime = (post) => {
  const words = post.body.filter((b) => !b.startsWith("NOTE:")).join(" ").replace(/PROFILE:[^|]*\|/g, "").split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
};

// First lines of an essay, used when it has no subtitle.
const excerpt = (post, max = 170) => {
  const first = (post.body.find((b) => !/^(##|>|-|NOTE:|PROFILE:|\d+\.)\s?/.test(b)) || "").replace(/==/g, "");
  return first.length <= max ? first : first.slice(0, first.lastIndexOf(" ", max)) + "…";
};

// ── Nav ────────────────────────────────────────────────
const navToggle = $(".nav-toggle");
navToggle.addEventListener("click", () => {
  const open = $("#nav-links").classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});
$("#nav-links").addEventListener("click", (e) => {
  if (e.target.tagName === "A") { $("#nav-links").classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); }
});

// ── Theme ──────────────────────────────────────────────
const root = document.documentElement;
try { const saved = localStorage.getItem("theme"); if (saved) root.dataset.theme = saved; } catch {}
$(".theme-toggle").addEventListener("click", () => {
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
});

$("#year").textContent = new Date().getFullYear();
