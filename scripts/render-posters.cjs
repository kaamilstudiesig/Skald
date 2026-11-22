// Saves each poster on /poster-sheet as a PNG (for public/posters/<id>.webp) and the
// social share card (for src/app/opengraph-image.png).
// Needs the dev server on :3100 and playwright-core with a Chromium:
//   npm run dev -- -p 3100
//   npx -y -p playwright-core@1.64.1 node scripts/render-posters.cjs .posters-tmp
// Then convert the poster PNGs to webp (any tool, quality ~88) into public/posters/
// and copy .posters-tmp/og.png to src/app/opengraph-image.png.
const { chromium } = require("playwright-core");
const fs = require("fs");

(async () => {
  const out = process.argv[2] || ".posters-tmp";
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3100/poster-sheet", { waitUntil: "domcontentloaded" });
  await page.waitForSelector("[data-poster]");
  await page.addStyleTag({ content: "nextjs-portal,.sk-nav,.sk-footer{display:none!important}" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  for (const el of await page.$$("[data-poster]")) {
    const id = await el.getAttribute("data-poster");
    await (await el.$(".sk-poster")).screenshot({ path: out + "/" + id + ".png", omitBackground: true });
    console.log("saved", id);
  }
  const og = await browser.newContext({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  const p2 = await og.newPage();
  await p2.goto("http://localhost:3100/poster-sheet", { waitUntil: "domcontentloaded" });
  await p2.waitForSelector("[data-og]");
  await p2.evaluate(() => document.fonts.ready);
  await p2.waitForTimeout(800);
  await (await p2.$("[data-og]")).screenshot({ path: out + "/og.png" });
  console.log("saved og");
  await browser.close();
})();
