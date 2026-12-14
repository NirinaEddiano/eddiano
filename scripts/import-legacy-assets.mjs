import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const sourceDir = process.argv[2];
const targetDir = process.argv[3] ?? "public/assets/legacy";

if (!sourceDir) {
  console.error("Usage: node scripts/import-legacy-assets.mjs <sourceDir> [targetDir]");
  process.exit(1);
}

const assets = [
  { from: "queuemaster.png", to: "queuemaster.webp" },
  { from: "taléoenvironnement.png", to: "taleo-environnement.webp" },
  { from: "Sasionplus.png", to: "saison-plus.webp" },
  { from: "smartLaptopImg.png", to: "smart.webp" },
  { from: "RespirePropre.png", to: "respire-propre.webp" },
  { from: "MoviesEddiano.png", to: "movies-eddiano.webp" },
  { from: "edumentor.png", to: "edumentor.webp" },
  { from: "zobmadagascar.png", to: "zob-madagascar.webp" },
  { from: "my-photo.png", to: "eddiano-portrait.webp", portrait: true },
];

await mkdir(targetDir, { recursive: true });

for (const asset of assets) {
  const input = path.join(sourceDir, asset.from);
  const output = path.join(targetDir, asset.to);

  const pipeline = sharp(input).rotate().resize({
    width: asset.portrait ? 900 : 1400,
    withoutEnlargement: true,
  });

  if (asset.portrait) {
    await pipeline.webp({ quality: 86 }).toFile(output);
  } else {
    await pipeline.webp({ quality: 82 }).toFile(output);
  }

  console.log(`✓ ${asset.to}`);
}

console.log("Anciens visuels importés et optimisés.");
