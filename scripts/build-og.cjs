// Builds the per-page share images (1200×630) from the real plate photos.
const sharp = require("sharp");
const W = 1200, H = 630;
const bg = Buffer.from(`<svg width="${W}" height="${H}"><defs>
  <radialGradient id="g" cx="70%" cy="50%" r="75%"><stop offset="0" stop-color="#1F4A3C"/><stop offset="1" stop-color="#10291F"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  ${[220, 300, 380, 460, 540].map((r) => `<circle cx="${W * 0.7}" cy="${H * 0.5}" r="${r}" fill="none" stroke="#F5F0E6" stroke-opacity=".05" stroke-width="2"/>`).join("")}
</svg>`);
const shadow = (d) => Buffer.from(`<svg width="${d}" height="${d}"><defs><radialGradient id="s"><stop offset=".6" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><circle cx="${d / 2}" cy="${d / 2}" r="${d / 2}" fill="url(#s)"/></svg>`);
const D = {
  monday: ["/meals/monday-breakfast.webp", "/meals/monday-lunch.webp", "/meals/monday-dinner.webp"],
  tuesday: ["/meals/tuesday-breakfast.webp", "/meals/fishfry-lunch.webp", "/meals/tuesday-dinner.webp"],
  wednesday: ["/meals/wednesday-breakfast.webp", "/meals/wednesday-lunch.webp", "/meals/wednesday-dinner.webp"],
  thursday: ["/meals/thursday-breakfast.webp", "/meals/fishfry-lunch.webp", "/meals/thursday-dinner.webp"],
  friday: ["/meals/friday-breakfast.webp", "/meals/friday-chicken-lunch.webp", "/meals/friday-dinner.webp"],
  saturday: ["/meals/saturday-breakfast.webp", "/meals/saturday-lunch.webp", "/meals/saturday-dinner.webp"],
};
const healthy = ["/healthy/plate-oats.webp", "/healthy/plate-bowl.webp", "/healthy/plate-dinner.webp"];
const SETS = {
  home: [D.tuesday[0], D.monday[1], healthy[1]],
  healthy,
  menu: [D.tuesday[0], D.monday[1], D.thursday[2]],
  dishes: [D.wednesday[0], D.friday[1], D.monday[2]],
  "plan-breakfast": [D.monday[0], D.tuesday[0], D.wednesday[0]],
  "plan-lunch": [D.monday[1], D.wednesday[1], D.friday[1]],
  "plan-dinner": [D.monday[2], D.thursday[2], D.wednesday[2]],
  "plan-complete": [D.tuesday[0], D.monday[1], D.thursday[2]],
  ...Object.fromEntries(Object.entries(D).map(([k, v]) => ["day-" + k, v])),
};
(async () => {
  const logo = await sharp("public/alba-lockup.png").resize(250).toBuffer();
  for (const [name, plates] of Object.entries(SETS)) {
    // three plates: a large hero plate with two smaller ones tucked behind
    const spec = [{ d: 300, x: 590, y: 300 }, { d: 300, x: 880, y: 310 }, { d: 400, x: 690, y: 115 }];
    const order = [plates[0], plates[2], plates[1]];
    const layers = [{ input: logo, left: 80, top: (H - 250) / 2 - 10 }];
    for (const [i, s] of spec.entries()) {
      layers.push({ input: await sharp(shadow(s.d + 40)).toBuffer(), left: s.x - 20, top: s.y - 6 });
      layers.push({ input: await sharp("public" + order[i]).resize(s.d, s.d).toBuffer(), left: s.x, top: s.y - 20 });
    }
    // keep everything inside the frame
    const fit = layers.map((l) => ({ ...l, top: Math.max(0, Math.min(l.top, H - 1)), left: Math.max(0, l.left) }));
    await sharp(bg).composite(fit).flatten({ background: "#10291F" }).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/og/${name}.jpg`);
  }
  console.log("built", Object.keys(SETS).length);
})();
