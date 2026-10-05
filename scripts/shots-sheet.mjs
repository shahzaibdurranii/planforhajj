import sharp from "sharp";
import { readdir } from "node:fs/promises";

const dir = process.argv[2] ?? ".next/shots";
const out = process.argv[3] ?? ".tmp-images/shots-sheet.jpg";
const files = (await readdir(dir)).filter((f) => f.endsWith(".png")).sort();

const cols = 4;
const tw = 460;
const th = 300;
const rows = Math.ceil(files.length / cols);
const composites = [];

for (let i = 0; i < files.length; i++) {
  const name = files[i].replace(".png", "");
  const labelSvg = Buffer.from(
    `<svg width="${tw - 8}" height="20"><text x="6" y="14" fill="#f59e0b" font-size="13" font-family="sans-serif">${name}</text></svg>`,
  );
  const label = await sharp({
    create: { width: tw - 8, height: 20, channels: 3, background: "#111111" },
  })
    .composite([{ input: labelSvg, top: 0, left: 0 }])
    .png()
    .toBuffer();
  const img = await sharp(`${dir}/${files[i]}`)
    .resize(tw - 8, th - 32, { fit: "cover", position: "top" })
    .toBuffer();
  const cell = await sharp({
    create: { width: tw - 8, height: th - 8, channels: 3, background: "#ffffff" },
  })
    .composite([
      { input: label, top: 0, left: 0 },
      { input: img, top: 24, left: 0 },
    ])
    .png()
    .toBuffer();
  composites.push({ input: cell, left: (i % cols) * tw, top: Math.floor(i / cols) * th });
}

await sharp({
  create: { width: cols * tw, height: rows * th, channels: 3, background: "#1a1a1a" },
})
  .composite(composites)
  .jpeg({ quality: 82 })
  .toFile(out);

console.log(`sheet done: ${out} (${files.length} shots)`);
