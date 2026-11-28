import sharp from "sharp";
import { readFile } from "node:fs/promises";

const og = await readFile(new URL("./og-source.svg", import.meta.url));
await sharp(og).png().toFile("public/og.png");

const icon = await readFile(new URL("../app/icon.svg", import.meta.url));
await sharp(icon).resize(180, 180).png().toFile("public/apple-icon.png");

console.log("Generated public/og.png and public/apple-icon.png");
