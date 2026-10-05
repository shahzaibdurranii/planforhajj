import sharp from "sharp";
import { readdir, readFile } from "node:fs/promises";

const dir = process.argv[2] ?? ".tmp-images";
const files = (await readdir(dir)).filter((f) => f.endsWith(".jpg")).sort();

const manifest = JSON.parse(
  (await readFile(`${dir}/manifest.json`, "utf8")).replace(/^\uFEFF/, ""),
);
const byFile = Object.fromEntries(manifest.map((m) => [m.file, m]));

for (const f of files) {
  const { width, height } = await sharp(`${dir}/${f}`).metadata();
  const { data, info } = await sharp(`${dir}/${f}`)
    .resize(64, 64, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let lum = 0;
  let r = 0;
  let g = 0;
  let b = 0;
  const n = info.width * info.height;
  for (let i = 0; i < data.length; i += info.channels) {
    const R = data[i];
    const G = data[i + 1];
    const B = data[i + 2];
    r += R;
    g += G;
    b += B;
    lum += 0.2126 * R + 0.7152 * G + 0.0722 * B;
  }
  const meta = byFile[f];
  console.log(
    [
      f,
      `${width}x${height}`,
      `L=${(lum / n).toFixed(1)}`,
      `rgb=(${(r / n).toFixed(0)},${(g / n).toFixed(0)},${(b / n).toFixed(0)})`,
      meta ? meta.title.replace("File:", "") : "-",
      meta ? meta.lic : "",
    ].join(" | "),
  );
}
