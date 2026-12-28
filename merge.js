// Adds what the sync agent imported (synced.js) on top of data.js. data.js is never rewritten.
(() => {
  const D = window.DATA, S = window.SYNCED || {};
  const norm = s => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}+#]+/gu, " ").trim();
  const keyOf = (sec, x) => [sec, norm(x.title), norm(sec === "experience" ? x.company : sec === "education" ? x.place : "")].join("|");
  const blank = {
    projects: { kind: "Project", text: "", stack: "", highlights: [], color: "#221a4d", image: "", url: "", code: "", details: [], photos: [] },
    more: { text: "", details: [], photos: [] }
  };
  for (const sec of ["experience", "projects", "more", "training", "education"]) {
    D[sec] = D[sec] || [];
    for (const item of (S.add && S.add[sec]) || []) D[sec].push({ ...blank[sec], ...item });
    for (const x of D[sec]) Object.assign(x, S.update && S.update[keyOf(sec, x)]);
  }
  for (const [name, items] of Object.entries((S.add && S.add.skills) || {})) {
    const group = D.skills.find(g => g.name === name);
    if (group) group.items.push(...items.filter(i => !group.items.includes(i)));
  }
})();
