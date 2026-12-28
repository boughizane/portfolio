const D = window.DATA;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = v => Math.min(1, Math.max(0, v));

/* ---------- content ---------- */
const fullName = `${D.firstName} ${D.lastName}`;
$$("[data-t]").forEach(n => n.textContent = D[n.dataset.t]);
$(".full").textContent = fullName;
$("#giant").textContent = fullName;
$("#draft").hidden = !D.draft;

D.about.split(" ").forEach(w => $("#statement").append(el("span", { textContent: w }), " "));
D.facts.forEach(f => $("#facts").append(el("div", {}, el("dt", { textContent: f.label }), el("dd", { textContent: f.value }))));

D.skills.forEach(g => $("#skillList").append(el("div", { className: "group" },
  el("h3", { textContent: g.name }), el("p", { textContent: g.note }),
  el("ul", { className: "chips" }, ...g.items.map(i => el("li", { textContent: i }))))));

function moreButton(p) {
  const b = el("button", { type: "button", className: "btn", textContent: "More about project" });
  b.onclick = () => {
    $("#mTitle").textContent = p.title;
    $("#mKind").textContent = [p.kind, p.stack].filter(Boolean).join(" · ");
    $("#mText").replaceChildren(...p.details.map(t => el("p", { textContent: t })));
    $("#mPhotos").replaceChildren();
    thumbs(p.photos, $("#mPhotos"));
    $("#mNone").hidden = p.photos.length > 0;
    $("#mArrows").hidden = p.photos.length < 2;
    $("#modal").showModal();
    $("#modal").scrollTop = $("#mPhotos").scrollLeft = 0;
  };
  return b;
}

function videoButton(p) {
  const b = el("button", { type: "button", className: "btn", textContent: "▶ Watch video" });
  b.onclick = () => {
    const v = $("#clip");
    if (v.getAttribute("src") !== p.video) Object.assign(v, { poster: p.video.replace(".mp4", ".jpg"), src: p.video });
    $("#player").showModal();
    v.play().catch(() => {}); // the controls are there if the browser blocks it
  };
  return b;
}
$("#player").addEventListener("close", () => $("#clip").pause());

let album = [], at = 0;
function openPhoto(list, i) {
  album = list; at = (i + list.length) % list.length;
  $("#big").src = album[at];
  $("#count").textContent = `${at + 1} / ${album.length}`;
  if (!$("#viewer").open) $("#viewer").showModal();
}
$("#prev").onclick = () => openPhoto(album, at - 1);
$("#next").onclick = () => openPhoto(album, at + 1);
$("#viewer").addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") openPhoto(album, at - 1);
  if (e.key === "ArrowRight") openPhoto(album, at + 1);
});
$$("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d || e.target.closest(".close")) d.close(); }));

D.projects.forEach((p, i) => {
  const info = el("div", { className: "info" },
    el("p", { textContent: p.text }), el("p", { className: "stack-line", textContent: p.stack }));
  const btns = el("div");
  if (p.url) btns.append(el("a", { className: "btn", href: p.url, target: "_blank", rel: "noopener", textContent: "Open" }));
  if (p.code) btns.append(el("a", { className: "btn", href: p.code, target: "_blank", rel: "noopener", textContent: "See the code" }));
  if (p.video) btns.append(videoButton(p));
  btns.append(moreButton(p));
  info.append(btns);
  const shot = el("div", { className: "shot", });
  if (!p.image) shot.append(el("ul", {}, ...p.highlights.map(h => el("li", { textContent: h }))));
  if (p.image) {
    Object.assign(shot.style, { backgroundImage: `url("${p.image}")`, backgroundPosition: p.pos || "center" });
    info.insertBefore(el("p", { className: "points", textContent: p.highlights.join(" · ") }), btns);
  }
  const card = el("article", { className: "card" },
    el("h3", { textContent: p.title }), el("span", { className: "kind", textContent: p.kind }), info, shot);
  card.style.background = p.color;
  $("#cards").append(card);
});

D.experience.forEach(x => $("#expList").append(el("li", {}, el("h3", { textContent: x.title }),
  el("span", { textContent: [x.company, x.dates, x.text].filter(Boolean).join(" · ") }))));
$("#experience").hidden = !D.experience.length;
D.more.forEach(m => $("#moreList").append(el("li", {}, el("h3", { textContent: m.title }), el("span", { textContent: m.text }), moreButton(m))));
D.leadership.forEach(m => $("#leadList").append(el("li", {}, el("h3", { textContent: m.title }), el("span", { textContent: m.text }))));
const thumbs = (list, box, from = 0, to = list.length) => list.slice(from, to).forEach((src, i) => {
  const b = el("button", { type: "button", className: "thumb" }, el("img", { src, alt: `Photo ${from + i + 1}`, loading: "eager" }));
  b.onclick = () => openPhoto(list, from + i);
  box.append(b);
});
thumbs(D.gallery, $("#gallery"));
[["#gPrev", "#gallery", -1], ["#gNext", "#gallery", 1], ["#mPrev", "#mPhotos", -1], ["#mNext", "#mPhotos", 1]].forEach(([id, row, way]) =>
  $(id).onclick = () => $(row).scrollBy({ left: way * $(row).clientWidth * .8, behavior: calm ? "auto" : "smooth" }));
D.training.forEach(m => $("#trainList").append(el("li", {}, el("h3", { textContent: m.title }), el("span", { textContent: m.text }))));
$("#quote").textContent = D.quote.text;
$("#quoteBy").textContent = D.quote.by;
$("#facts").append(el("div", {}, el("dt", { textContent: "Languages" }), el("dd", { textContent: D.languages })));
D.education.forEach(e => $("#eduList").append(el("div", { className: "school" },
  el("small", { textContent: e.tag }), el("h3", { textContent: e.title }), el("p", { textContent: e.place }),
  el("p", { textContent: e.years }),
  el("div", { className: "bars" }, ...Array.from({ length: e.total }, (_, i) => el("i", { className: i < e.done ? "on" : "" }))))));

if (D.cv) Object.assign($("#cv"), { href: D.cv, download: "" }); else $("#cv").hidden = true;

D.links.forEach(l => $("#links").append(el("li", {}, el("span", { textContent: l.label }),
  el("a", { href: l.url, target: "_blank", rel: "noopener", textContent: "Open ↗" }))));
if (D.email) $("#links").prepend(el("li", {}, el("span", { textContent: "Email" }), el("a", { href: `mailto:${D.email}`, textContent: D.email })));

$("#send").textContent = D.email ? "Send by email" : "Copy message";
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Hi ${D.firstName}, I'm ${f.get("who") || "..."}. I'd like to talk about ${f.get("what")}.\n\n${f.get("msg")}`.trim();
  if (D.email) {
    location.href = `mailto:${D.email}?subject=${encodeURIComponent("From your portfolio")}&body=${encodeURIComponent(text)}`;
  } else {
    navigator.clipboard.writeText(text).then(
      () => $("#status").textContent = "Copied. Paste it in a LinkedIn message.",
      () => $("#status").textContent = "Couldn't copy. Please write to me on LinkedIn.");
  }
});

/* ---------- theme ---------- */
const root = document.documentElement;
// "only light" asks browsers not to recolour the light theme. Samsung Internet does it anyway, so no switch there.
$("#theme").onclick = () => {
  const dark = root.classList.toggle("dark");
  root.style.colorScheme = dark ? "dark" : "only light";
};
$("#theme").hidden = /SamsungBrowser/i.test(navigator.userAgent);

/* ---------- intro: tile wall that raises the initials ---------- */
(() => {
  const intro = $("#intro"), c = $("#wall"), g = c.getContext("2d");
  const end = () => { intro.classList.add("done"); setTimeout(() => intro.remove(), 800); };
  $("#skip").onclick = end;
  if (calm) return intro.remove();
  const W = c.width = innerWidth, H = c.height = innerHeight;
  const size = Math.max(8, Math.round(W / 110));
  const m = el("canvas", { width: W, height: H }).getContext("2d", { willReadFrequently: true });
  m.font = `800 ${Math.min(W * .34, H * .6)}px Unbounded, "Arial Black", sans-serif`;
  m.textAlign = "center"; m.textBaseline = "middle";
  m.fillText(D.initials, W / 2, H / 2);
  const mask = m.getImageData(0, 0, W, H).data;
  const tiles = [];
  for (let y = 0; y < H; y += size)
    for (let x = 0; x < W; x += size)
      tiles.push({ x, y, on: mask[((y + size / 2 | 0) * W + (x + size / 2 | 0)) * 4 + 3] > 128, r: Math.random() });
  let t0;
  const draw = t => {
    if (!intro.isConnected) return;
    t0 ??= t;
    const s = (t - t0) / 1000;
    g.fillStyle = "#15141a"; g.fillRect(0, 0, W, H);
    for (const k of tiles) {
      const rise = k.on ? clamp((s - .3 - k.x / W * 1.1 - k.r * .3) * 2) : 0;
      const d = rise * size * 1.2;
      if (rise) { g.fillStyle = "#5b34d6"; g.fillRect(k.x, k.y, size - 1, size - 1); }
      const v = rise ? 120 + rise * 100 + k.r * 20 : 34 + k.r * 14 + Math.sin(s * 3 + k.x * .012 + k.y * .02) * 5;
      g.fillStyle = `rgb(${v},${v},${v + 8})`;
      g.fillRect(k.x - d * .5, k.y - d, size - 1, size - 1);
    }
    s < 3.2 ? requestAnimationFrame(draw) : end();
  };
  document.fonts.ready.then(() => requestAnimationFrame(draw));
  setTimeout(() => intro.isConnected && end(), 6000);
})();

/* ---------- hero: the cursor lens reveals the robot under the photo ---------- */
(() => {
  const box = $("#portrait"), img = $("#photo"), lens = $("#lens"), g = lens.getContext("2d");
  const robot = new Image(), fit = D.robotFit, pad = 140;
  img.onerror = () => box.classList.add("empty");
  img.src = D.photo;
  robot.src = D.robot;
  const clear = () => g.clearRect(0, 0, lens.width, lens.height);
  const move = e => {
    if (!robot.naturalWidth || !img.naturalWidth) return;
    const r = img.getBoundingClientRect(), b = box.getBoundingClientRect();
    // the canvas is bigger than the photo so the circle is never cut off
    Object.assign(lens.style, { left: `${r.left - b.left - pad}px`, top: `${r.top - b.top - pad}px`, width: `${r.width + pad * 2}px`, height: `${r.height + pad * 2}px` });
    lens.width = r.width + pad * 2; lens.height = r.height + pad * 2;
    const x = e.clientX - r.left + pad, y = e.clientY - r.top + pad;
    const R = Math.max(80, r.width * .34), k = r.width / img.naturalWidth;
    g.save(); g.beginPath(); g.arc(x, y, R, 0, 7); g.clip();
    g.fillStyle = "#0b0712"; g.fillRect(0, 0, lens.width, lens.height);
    g.drawImage(robot, pad + fit.x * k, pad + fit.y * k, robot.naturalWidth * fit.scale * k, robot.naturalHeight * fit.scale * k);
    g.restore();
    g.strokeStyle = "#ff4a2e"; g.lineWidth = 3; g.shadowColor = "#ff4a2e"; g.shadowBlur = 18;
    g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke();
  };
  box.addEventListener("pointermove", move);
  box.addEventListener("pointerdown", move);
  box.addEventListener("pointerleave", clear);
  box.addEventListener("pointercancel", clear);
  box.addEventListener("pointerup", e => { if (e.pointerType !== "mouse") clear(); });
  box.addEventListener("contextmenu", e => e.preventDefault());
})();

/* ---------- background: soft moving contour blobs ---------- */
(() => {
  const c = $("#bg"), g = c.getContext("2d");
  const size = () => { c.width = innerWidth; c.height = innerHeight; };
  size(); addEventListener("resize", size);
  const draw = t => {
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = getComputedStyle(root).getPropertyValue("--blob");
    for (let i = 0; i < 9; i++) {
      const cx = ((i * .37 + .1) % 1) * c.width, cy = ((i * .61 + .15) % 1) * c.height;
      const R = 70 + (i % 4) * 45;
      g.beginPath();
      for (let a = 0; a <= 6.3; a += .1) {
        const r = R * (1 + .28 * Math.sin(3 * a + i + t / 2600) + .16 * Math.sin(5 * a - t / 3400 + i));
        g.lineTo(cx + Math.cos(a) * r * 1.3, cy + Math.sin(a) * r);
      }
      g.fill();
    }
    if (!calm) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();

/* ---------- scroll effects ---------- */
const words = $$("#statement span"), groups = $$(".group"), layers = $$(".layer"), cards = $$(".card");
const navLinks = $$(".nav nav a");
function onScroll() {
  const H = innerHeight;
  const s = $("#statement").getBoundingClientRect();
  const lit = clamp((H * .85 - s.top) / (s.height + H * .25)) * words.length;
  words.forEach((w, i) => w.classList.toggle("lit", i < lit));

  let active = 0;
  groups.forEach((n, i) => { if (n.getBoundingClientRect().top < H * .55) active = i; });
  groups.forEach((n, i) => n.classList.toggle("on", i === active));
  layers.forEach((n, i) => {
    n.classList.toggle("on", i === active);
    n.style.transform = `translateZ(${i * 55 + (i === active ? 28 : 0) - 80}px)`;
  });

  const b = $("#bigword").getBoundingClientRect();
  const p = clamp(-b.top / (b.height - H));
  $("#bigword span").style.transform = calm ? "" : `scale(${1 + p ** 3 * 18})`;
  $("#bigword span").style.opacity = 1 - clamp((p - .8) * 5);

  // a card shrinks a little as the next one covers it
  cards.forEach((c, i) => {
    const next = cards[i + 1];
    const q = next ? clamp(1 - (next.getBoundingClientRect().top - c.getBoundingClientRect().top) / (H * .6)) : 0;
    c.style.transform = `scale(${1 - q * .06})`;
  });

  let cur = "";
  ["about", "skills", "work", "education"].forEach(id => { if ($("#" + id).getBoundingClientRect().top < H * .5) cur = id; });
  if ($("#contact").getBoundingClientRect().top < H * .5) cur = "";
  navLinks.forEach(a => a.classList.toggle("on", a.hash === "#" + cur));
}
const phone = matchMedia("(max-width:760px)");
const stick = () => cards.forEach((c, i) => {
  const [start, step, gap] = phone.matches ? [72, 8, 72] : [96, 12, 12];
  c.style.top = `${Math.min(start + i * step, innerHeight - c.offsetHeight - gap)}px`;
});
stick();
addEventListener("resize", stick);
document.fonts.ready.then(stick);
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();
