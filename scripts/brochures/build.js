// Usage: NODE_PATH=$(npm root -g) node scripts/brochures/build.js sf-lims
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const slug = process.argv[2] || "sf-lims";
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto("file://" + path.resolve(__dirname, slug + ".html"), { waitUntil: "networkidle" });
  await p.pdf({ path: path.resolve(__dirname, "../../public/brochures", slug + "-brochure.pdf"), width: "210mm", height: "297mm", printBackground: true });
  await b.close();
})();
