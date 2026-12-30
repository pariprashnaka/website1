// Usage: NODE_PATH=$(npm root -g) node scripts/brochures/gen.js <product-slug>
// Builds public/brochures/<slug>-brochure.pdf + <slug>-cover.webp from lib/content.ts and v2-product-screens.ts
const fs = require("fs"), path = require("path"), ts = require("typescript");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "../..");
const load = (f) => {
  const js = ts.transpileModule(fs.readFileSync(path.join(root, f), "utf8"), { compilerOptions: { module: 1, target: 99 } }).outputText;
  const m = { exports: {} }; new Function("module", "exports", "require", js)(m, m.exports, require); return m.exports;
};
const base = (slug, t) => `${slug}-${t.toLowerCase().replace(/['’]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
(async () => {
  const slug = process.argv[2];
  const p = load("lib/content.ts").products.find((x) => x.slug === slug);
  if (!p) throw new Error("unknown product " + slug);
  const screens = (load("components/v2/v2-product-screens.ts").PRODUCT_SCREENS[slug] || [])
    .map((s) => { const e = ["png", "webp", "jpg"].find((x) => fs.existsSync(path.join(root, `public/screenshots/${slug}/${base(slug,s.title)}.${x}`))); return e && { ...s, src: path.join(root, `public/screenshots/${slug}/${base(slug,s.title)}.${e}`) }; })
    .filter(Boolean);
  const css = fs.readFileSync(path.join(__dirname, "sf-lims.html"), "utf8").match(/<style>([\s\S]*?)<\/style>/)[1];
  const mark = path.join(root, "public/brand/mark.png");
  const brand = `<div class="brand"><img src="file://${mark}"><b>SystemFriendly <span>Labs</span></b></div>`;
  const first = p.pitch.split(/(?<=\.)\s/)[0];
  const hero = screens[0]
    ? `<div class="shot"><img src="file://${screens[0].src}"></div>`
    : `<div class="shot" style="background:linear-gradient(135deg,#2a170a,#120d09);padding:12mm;display:flex;flex-wrap:wrap;gap:3mm;align-content:flex-start;box-shadow:0 10mm 30mm rgba(232,115,26,.28)">${p.features.slice(0, 9).map((f) => `<i style="font-style:normal;font-size:9pt;color:#f5c49a;border:.3mm solid rgba(245,196,154,.4);padding:2mm 4mm;border-radius:99mm">${esc(f.split(" — ")[0])}</i>`).join("")}</div>`;
  const steps = screens.slice(0, 3).map((s, i) => `<div class="step"><div class="im"><img src="file://${s.src}"></div><div><div class="n">Screen ${i + 1}</div><h5>${esc(s.title)}</h5><p>${esc(s.caption)}</p></div></div>`).join("");
  const top = (t) => `<div class="top">${brand}<small>${esc(p.name)} · ${t}</small></div>`;
  const cta = `<div class="cta"><div><h6>See ${esc(p.name)}<br>on your own data.</h6></div><div>WhatsApp&nbsp; +91 95088 76846<br>info@systemfriendly.com<br>systemfriendly.com</div></div>`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(p.name)} Brochure</title><style>${css}.step .im{height:44mm}.steps{gap:5mm}</style></head><body>
<section class="pg cover">${brand}<div class="kick">${esc(p.tag)}</div><h1>${esc(p.name)}</h1><h2>${esc(first)}</h2>${hero}<div class="foot"><span>${esc(p.name)} by SystemFriendly Labs</span><span>systemfriendly.com</span></div></section>
<section class="pg in">${top("Overview")}<h3>What it does, <em>in plain words.</em></h3><p>${esc(p.overview)}</p>
<div class="two" style="margin-top:8mm"><div class="card"><h4>The everyday problem</h4><p>${esc(p.problem)}</p></div><div class="card dark"><h4>How it works here</h4><p>${esc(p.solution)}</p></div></div>
<h3 style="margin-top:10mm;font-size:21pt">Everything <em>included.</em></h3><ul class="feat">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
<p class="note" style="margin-top:6mm">${esc(p.results)}</p></section>
<section class="pg in">${top(steps ? "Screens" : "Get started")}<h3>${steps ? "See it <em>working.</em>" : "Built <em>with you.</em>"}</h3>${steps ? `<div class="steps">${steps}</div>` : `<p>Every business runs a little differently. Our team sits with you, sets ${esc(p.name)} up around the way you work today, and goes live alongside you.</p><div class="two" style="margin-top:8mm"><div class="card"><h4>Setup</h4><p>We configure your catalogue, users, rates and workflows with you, so day one feels familiar.</p></div><div class="card dark"><h4>Support</h4><p>Reach the team on WhatsApp or email. A real person from the team replies.</p></div></div>`}<p class="note">Plans and pricing are shared on a short call, based on how you run. Features shown may vary by plan.</p>${cta}</section></body></html>`;
  const file = path.join(__dirname, `.${slug}.tmp.html`);
  fs.writeFileSync(file, html);
  const b = await chromium.launch(); const pg = await b.newPage();
  await pg.goto("file://" + file, { waitUntil: "networkidle" });
  await pg.pdf({ path: path.join(root, "public/brochures", `${slug}-brochure.pdf`), width: "210mm", height: "297mm", printBackground: true });
  const v = await b.newPage({ viewport: { width: 794, height: 1123 } });
  await v.goto("file://" + file, { waitUntil: "networkidle" });
  await v.screenshot({ path: "/tmp/" + slug + "-cover.png" });
  await b.close(); fs.unlinkSync(file);
})();
