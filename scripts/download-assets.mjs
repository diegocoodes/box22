import { mkdir, writeFile } from "node:fs/promises";

// Licensed Unsplash reference photography. Never present these as Box22 work.
const assets = [
  ["hero.webp", "photo-1614200187524-dc4b892acf16", 1800, 1100, 0.61],
  ["hero-mobile.webp", "photo-1614200187524-dc4b892acf16", 800, 1000, 0.61],
  ["social.webp", "photo-1614200187524-dc4b892acf16", 1200, 630, 0.61],
  ["pintura.webp", "photo-1503376780353-7e6692767b70", 1000],
  ["estetica.webp", "photo-1607860108855-64acf2078ed9", 1000],
  ["detalhe.webp", "photo-1507136566006-cfc505b114fc", 1000, 1000, 0.65],
];

await mkdir("public/images", { recursive: true });
for (const [name, id, width, height, focalY] of assets) {
  const crop = height
    ? `&h=${height}&crop=focalpoint&fp-y=${focalY}&fp-x=.5`
    : "";
  const url = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=78&fm=webp${crop}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  await writeFile(
    `public/images/${name}`,
    Buffer.from(await response.arrayBuffer()),
  );
  console.log(`Downloaded ${name}`);
}
