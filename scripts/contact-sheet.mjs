import sharp from "sharp";
import { readdir } from "node:fs/promises";

const dir = process.argv[2] ?? ".tmp-images";
const files = (await readdir(dir)).filter((f) => f.endsWith(".jpg")).sort();
const W = 420;
const H = 300;
const LABEL = 34;
const cols = 3;
const rows = Math.ceil(files.length / cols);

const tiles = [];
for (let i = 0; i < files.length; i++) {
  const col = i % cols;
  const row = Math.floor(i / cols);
  const thumb = await sharp(`${dir}/${files[i]}`)
    .resize(W, H, { fit: "cover", position: "attention" })
    .toBuffer();
  const label = Buffer.from(
    `<svg width="${W}" height="${LABEL}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#0f172a"/>
      <text x="8" y="23" font-family="Arial" font-size="18" fill="#fbbf24">${files[i]}</text>
    </svg>`,
  );
  const tile = await sharp({
    create: { width: W, height: H + LABEL, channels: 3, background: "#000000" },
  })
    .composite([
      { input: thumb, top: 0, left: 0 },
      { input: label, top: H, left: 0 },
    ])
    .png()
    .toBuffer();
  tiles.push({ input: tile, left: col * W, top: row * (H + LABEL) });
}

await sharp({
  create: {
    width: cols * W,
    height: rows * (H + LABEL),
    channels: 3,
    background: "#000000",
  },
})
  .composite(tiles)
  .jpeg({ quality: 82 })
  .toFile(`${dir}/contact-sheet.jpg`);

console.log(`wrote ${dir}/contact-sheet.jpg with ${files.length} tiles:`, files.join(", "));
