// Usage: NODE_PATH=$(npm root -g) node scripts/brochures/sf-hms.js   (needs /tmp/hb/*.jpg screens, see commit notes)
// Builds public/brochures/sf-hms-brochure.pdf + /tmp/sf-hms-cover.png
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "../..");
const img = (n) => `file:///tmp/hb/${n}.jpg`;
const mark = `file://${path.join(root, "public/brand/mark.png")}`;
const brand = `<div class="brand"><img src="${mark}"><b>SystemFriendly <span>Labs</span></b></div>`;
const top = (t) => `<div class="top">${brand}<small>SF-HMS · ${t}</small></div>`;
const foot = (n) => `<div class="pf"><span>SF-Hospital Management System</span><span>systemfriendly.com</span><span>${n} / 7</span></div>`;
const frame = (n, w, extra = "") => `<div class="fr" style="width:${w}mm;${extra}"><div class="fb"><i></i><i></i><i></i></div><img src="${img(n)}"></div>`;
const call = (items) => `<div class="calls">${items.map(([h, t]) => `<div class="c"><b>${h}</b><p>${t}</p></div>`).join("")}</div>`;

const css = `
@page{size:210mm 297mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
:root{--o:#e8731a;--peach:#f5c49a;--ink:#14110d;--cream:#f7f2ea;--mute:#6f675c;--line:#ddd2c1}
body{font-family:Inter,Helvetica,Arial,sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;padding:15mm 16mm 0}
.pg:last-child{page-break-after:auto}
.brand{display:flex;align-items:center;gap:3mm;font-weight:600;font-size:11pt;letter-spacing:-.01em}
.brand img{height:9mm}.brand span{color:var(--o);font-weight:400}
.dark{background:radial-gradient(120% 70% at 85% 0%,#3a1f0c 0%,#120d09 55%,#0a0807 100%);color:#fff}
.dark .brand{color:#fff}
.in{background:var(--cream)}
.top{display:flex;justify-content:space-between;align-items:center;border-bottom:.3mm solid var(--line);padding-bottom:4mm;margin-bottom:8mm}
.top .brand{font-size:10pt}.top .brand img{height:7mm}.top small{font-size:7.5pt;color:var(--mute);letter-spacing:.16em;text-transform:uppercase}
.pf{position:absolute;left:16mm;right:16mm;bottom:8mm;display:flex;justify-content:space-between;font-size:7.5pt;color:#9a9082;border-top:.3mm solid var(--line);padding-top:3mm}
.kick{font-size:8.5pt;letter-spacing:.24em;text-transform:uppercase;color:var(--o);font-weight:600}
h1,h2,h3{font-family:Lora,Georgia,serif;font-weight:400}
h3{font-size:27pt;line-height:1.08;margin:2mm 0 4mm}h3 em{color:var(--o)}
p{font-size:10pt;line-height:1.62;color:#3b352c}
.lead{font-size:11pt;max-width:150mm}
/* cover */
.cv{padding-top:15mm}
.cv .kick{margin-top:26mm}
.cv h1{font-size:64pt;line-height:.98;margin-top:5mm;letter-spacing:-.01em}
.cv h1 em{display:block;color:var(--o);font-style:italic;font-size:44pt;margin-top:2mm}
.cv h2{font-style:italic;font-size:15pt;line-height:1.4;color:var(--peach);margin-top:7mm;max-width:140mm}
.cv .fr{position:absolute;left:16mm;bottom:20mm;box-shadow:0 12mm 34mm rgba(232,115,26,.32),0 0 0 .3mm rgba(255,255,255,.22)}
.cv .pf{border-color:rgba(255,255,255,.18);color:#b9b0a4}
/* frames */
.fr{border-radius:2.6mm;overflow:hidden;background:#fff;box-shadow:0 5mm 14mm rgba(60,38,16,.2),0 0 0 .25mm rgba(0,0,0,.12)}
.fb{height:5.2mm;background:#1b1b1f;display:flex;gap:1.3mm;align-items:center;padding-left:3mm}
.fb i{width:1.6mm;height:1.6mm;border-radius:50%;background:#4a4a52}
.fr img{display:block;width:100%}
/* blocks */
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin:7mm 0 6mm}
.stat{background:#fff;border:.3mm solid #e4dacb;border-radius:3mm;padding:5mm 4mm}
.stat b{display:block;font-family:Lora,Georgia,serif;font-weight:400;font-size:25pt;color:var(--o);line-height:1}
.stat span{display:block;font-size:8.5pt;color:var(--mute);margin-top:2mm;line-height:1.4}
.two{display:grid;grid-template-columns:1fr 1fr;gap:5mm}
.card{background:#fff;border:.3mm solid #e4dacb;border-radius:3mm;padding:6mm}
.card h4{font-family:Lora,Georgia,serif;font-weight:400;font-size:13pt;margin-bottom:2mm}
.card.d{background:#17110c;color:#fff;border-color:#17110c}.card.d p{color:#d9cfc2}.card.d h4{color:var(--peach)}
.calls{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;margin-top:10mm}
.c{border-top:.5mm solid var(--o);padding-top:3mm}
.c b{font-family:Lora,Georgia,serif;font-weight:400;font-size:12pt;display:block;margin-bottom:1.5mm}
.c p{font-size:9pt;line-height:1.55}
.row{display:grid;grid-template-columns:1fr auto;gap:6mm;align-items:center;margin-top:7mm}
.chips{display:flex;flex-wrap:wrap;gap:2.2mm;margin-top:5mm}.lead+.fr{margin-top:2mm}
.chips span{font-size:8.5pt;padding:1.6mm 3.4mm;border-radius:99mm;background:#fff;border:.3mm solid #e0d5c4;color:#3b352c}
.chips.dk span{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.18);color:#eadfce}
/* closing */
.ph{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm;margin-top:9mm}
.ph div{border:.3mm solid rgba(255,255,255,.18);border-radius:3mm;padding:5mm;background:rgba(255,255,255,.04)}
.ph em{font-style:normal;color:var(--o);font-size:8pt;letter-spacing:.2em;text-transform:uppercase;font-weight:600}
.ph h5{font-family:Lora,Georgia,serif;font-weight:400;font-size:14pt;margin:2mm 0 2mm}
.ph p{color:#cfc5b6;font-size:9pt}
.end h3{color:#fff}.end p{color:#d9cfc2}
.inc ul{list-style:none;columns:2;column-gap:8mm;margin-top:1mm}.inc li{font-size:9.5pt;color:#eadfce;padding:1.8mm 0 1.8mm 5mm;position:relative;border-bottom:.2mm solid rgba(255,255,255,.1)}.inc li:before{content:"";position:absolute;left:0;top:3.6mm;width:1.8mm;height:1.8mm;border-radius:50%;background:var(--o)}.inc{margin-top:10mm}
.cta{position:absolute;left:16mm;right:16mm;bottom:22mm;border-radius:4mm;background:var(--o);color:#1a0f06;padding:8mm 9mm;display:flex;justify-content:space-between;align-items:center}
.cta h6{font-family:Lora,Georgia,serif;font-weight:400;font-size:21pt;line-height:1.12}
.cta div:last-child{font-size:10.5pt;line-height:1.75;text-align:right;font-weight:500}
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><title>SF-Hospital Management System Brochure</title><style>${css}</style></head><body>

<section class="pg dark cv">${brand}
<div class="kick">Hospitals &amp; Clinics</div>
<h1>SF-HMS<em>One hospital. One screen.</em></h1>
<h2>The cloud hospital management system that takes a patient from first booking to final bill, without anyone switching systems.</h2>
${frame("today", 178)}
<div class="pf"><span>SF-Hospital Management System by SystemFriendly Labs</span><span>systemfriendly.com</span></div></section>

<section class="pg in">${top("Overview")}
<div class="kick">The platform</div>
<h3>Built around the way a hospital <em>actually runs.</em></h3>
<p class="lead">SF-HMS brings the whole patient journey into one platform: booking, registration, OPD, admissions and wards, lab, pharmacy, billing and follow-ups. Every person sees the same simple workspace, organised around their own work, and the hospital owner sees the day's numbers in one view.</p>
<div class="stats"><div class="stat"><b>11</b><span>connected workspaces, from Patients to Reports</span></div><div class="stat"><b>1</b><span>screen for every role, no switching between systems</span></div><div class="stat"><b>0</b><span>apps for patients to download</span></div><div class="stat"><b>2</b><span>separate bills per visit: consultation and pharmacy</span></div></div>
<div class="two"><div class="card"><h4>The everyday problem</h4><p>Paper registers, a billing tool, a separate pharmacy counter and phone calls for appointments. Patients wait without knowing their turn, handwritten prescriptions get lost, reports are chased by phone, and nobody has a clear picture of the day's visits, collections and stock.</p></div>
<div class="card d"><h4>How SF-HMS changes it</h4><p>Patients book on WhatsApp or the web. Reception confirms and registers. The doctor prescribes, orders lab tests and sets the follow-up. Bills, reports and reminders go out cleanly, and the whole day is visible from one dashboard.</p></div></div>
<div class="row"><div><div class="kick" style="margin-bottom:2mm">Your workspace, by role</div><p style="font-size:9.5pt;max-width:78mm">Front desk, billing, doctor and ward staff each land on the work that matters to them, with what needs attention flagged first.</p></div>${frame("patients", 66)}</div>
<div class="kick" style="margin-top:6mm">The eleven workspaces</div><div class="chips"><span>Today</span><span>Patients</span><span>Appointments</span><span>Admissions</span><span>Billing</span><span>Laboratory</span><span>Lab management</span><span>Pharmacy</span><span>Inventory</span><span>Reports</span><span>Administration</span></div>
${foot(2)}</section>

<section class="pg in">${top("Front desk &amp; OPD")}
<div class="kick">Patients &amp; appointments</div>
<h3>From first booking to <em>the right doctor.</em></h3>
<p class="lead" style="margin-bottom:6mm">Registration, bookings and the day's queue sit together, so reception always knows who is here, who is late and who is next.</p>
${frame("patients", 178)}
<div class="row" style="margin-top:6mm;grid-template-columns:1fr 118mm"><div><div class="c" style="margin-bottom:5mm"><b>Real doctor slots</b><p>Book against each doctor's actual available slots, with walk-in capacity held back and a waitlist for cancellations.</p></div><div class="c"><b>One next step per patient</b><p>Today's queue shows every doctor's patients for the day, with the next action for each, and the services waiting to be done.</p></div></div>${frame("appointments", 118)}</div>
<div class="kick" style="margin-top:9mm">Also in the consultation room</div><div class="chips"><span>Digital prescriptions with medicine autocomplete</span><span>Prescription slip printing</span><span>Lab orders linked to SF-LIMS</span><span>Follow-up reminders on WhatsApp</span><span>Full patient history</span><span>Doctor fees, hours and leave days</span></div>
${foot(3)}</section>

<section class="pg in">${top("Wards &amp; IPD")}
<div class="kick">Admissions &amp; nursing</div>
<h3>Every bed, every patient, <em>at a glance.</em></h3>
<p class="lead" style="margin-bottom:6mm">Ward occupancy, admissions and the nursing round are live in one place, with the things that need attention rising to the top.</p>
${frame("inpatients", 178)}
<div class="row" style="margin-top:6mm;grid-template-columns:118mm 1fr">${frame("nursing", 118)}<div><div class="c" style="margin-bottom:5mm"><b>Vitals that flag themselves</b><p>Abnormal readings turn red, with the time since the last vitals and the next medicine due.</p></div><div class="c"><b>Handover that travels</b><p>Shift handover notes sit on each patient card, so the next shift starts informed.</p></div></div></div>
<div class="kick" style="margin-top:9mm">What the ward board tracks</div><div class="chips"><span>Beds in use and free beds</span><span>Occupancy for every ward</span><span>Expected discharges</span><span>Urgent medicine requests</span><span>Medicines overdue</span><span>Discharge due but not ready</span><span>No doctor assigned</span><span>Diagnosis not written</span></div>
${foot(4)}</section>

<section class="pg in">${top("Billing &amp; money")}
<div class="kick">Billing dashboard</div>
<h3>Billed, collected and owed, <em>without a spreadsheet.</em></h3>
<p class="lead" style="margin-bottom:9mm">Consultation and pharmacy bills are raised separately, the way patients actually pay. The owner sees where the money stands at any moment.</p>
${frame("billing", 178)}
${call([["Collections by day","See money received for each of the last seven days, and today's collections split by payment mode."],["Charges that never post","Charges waiting to be put on a bill are tracked, so nothing earned goes unbilled."],["Dues by age","How old every outstanding balance is, from the first 30 days to over 90."]])}
<div class="kick" style="margin-top:10mm">Connected, not bolted on</div><div class="chips"><span>Pharmacy POS &amp; stock</span><span>Linked to SF-Inventory System</span><span>Lab orders linked to SF-LIMS</span><span>WhatsApp reports &amp; reminders</span></div>
${foot(5)}</section>

<section class="pg in">${top("Control &amp; trust")}
<div class="kick">Administration</div>
<h3>Set up once. <em>Stay in control.</em></h3>
<p class="lead" style="margin-bottom:9mm">Each hospital is configured for its own departments, roles and screens on the same proven platform, so a new hospital starts without a custom build.</p>
${frame("admin", 178)}
${call([["Roles &amp; permissions","Add teammates and control exactly what each role can open, from reception to the ward."],["Audit logs","Every action is recorded for the account, and the record cannot be changed."],["Patient access","Review emergency access and decide who may open which patient."]])}
<div class="kick" style="margin-top:10mm">Also in administration</div><div class="chips"><span>Departments &amp; profiles</span><span>Choose which fields appear on each form</span><span>Start page for each role</span><span>Getting-started checklist</span><span>Subscription plans</span></div>
${foot(6)}</section>

<section class="pg dark end">${brand}
<div class="kick" style="margin-top:20mm">Getting started</div>
<h3 style="font-size:31pt;margin-top:3mm">Configured for your hospital, <em>not rebuilt.</em></h3>
<p class="lead" style="margin-top:2mm">SF-HMS runs on one proven platform. Your hospital is set up around its own specialities, modules, slot rules and fee schedule, so you start from a working system, not a blank page.</p>
<div class="ph"><div><em>Step 1</em><h5>We configure it</h5><p>Departments, doctors, fee schedule, slot rules and the modules you need.</p></div><div><em>Step 2</em><h5>Each role gets its screen</h5><p>Front desk, doctors, nurses, pharmacy and billing each land on their own workspace.</p></div><div><em>Step 3</em><h5>You go live</h5><p>Bookings, registration, wards and billing run from one screen, from day one.</p></div></div>
<div class="chips dk" style="margin-top:9mm"><span>Cloud-based, nothing to install</span><span>Your data stays yours</span><span>Role-based access</span></div>
<div class="inc"><div class="kick" style="margin-bottom:3mm">Included with every hospital</div><ul><li>WhatsApp-first appointment booking</li><li>Patient registration with a unique ID</li><li>Digital prescriptions and slip printing</li><li>Pharmacy POS and stock</li><li>Lab orders linked to SF-LIMS</li><li>Separate consultation and pharmacy bills</li><li>Follow-up reminders with a booking link</li><li>Audit logs and role-based access</li></ul></div>
<div class="cta"><div><h6>See SF-HMS<br>working for your hospital.</h6></div><div>WhatsApp&nbsp; +91 95088 76846<br>info@systemfriendly.com<br>systemfriendly.com</div></div>
<div class="pf" style="border-color:rgba(255,255,255,.18);color:#b9b0a4"><span>SF-Hospital Management System</span><span>systemfriendly.com</span><span>7 / 7</span></div></section>
</body></html>`;

(async () => {
  const file = path.join(__dirname, ".sf-hms.tmp.html");
  fs.writeFileSync(file, html);
  const b = await chromium.launch();
  const pg = await b.newPage();
  await pg.goto("file://" + file, { waitUntil: "networkidle" });
  await pg.pdf({ path: path.join(root, "public/brochures/sf-hms-brochure.pdf"), width: "210mm", height: "297mm", printBackground: true });
  const v = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1 });
  await v.goto("file://" + file, { waitUntil: "networkidle" });
  await v.screenshot({ path: "/tmp/sf-hms-cover.png" });
  await b.close();
  fs.unlinkSync(file);
})();
