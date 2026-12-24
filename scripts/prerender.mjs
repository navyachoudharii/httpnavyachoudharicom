import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const distDir = path.resolve("dist");
const templatePath = path.join(distDir, "index.html");
const ssrEntry = path.resolve("dist-ssr/entry-server.js");
const placeholder = '<div id="root"></div>';

const requiredPhrases = [
  "Navya Choudhari is a",
  "founder and growth operator",
  "Friends call her",
  "Her career, as snakes and ladders",
  "Identity Labs",
  "Maaya",
  "ArmorIQ",
  "Women in Leadership Excellence Award",
  "Known facts",
  "navyachoudhari2@gmail.com",
];

if (!fs.existsSync(templatePath)) {
  throw new Error(`Missing ${templatePath}. Run the client build first.`);
}
if (!fs.existsSync(ssrEntry)) {
  throw new Error(`Missing ${ssrEntry}. Run the SSR build first.`);
}

const template = fs.readFileSync(templatePath, "utf8");
if (!template.includes(placeholder)) {
  throw new Error("Built index.html is missing the empty #root placeholder.");
}

const { render } = await import(pathToFileURL(ssrEntry).href);
const appHtml = render("/");
if (!appHtml || appHtml.length < 500) {
  throw new Error("Prerender produced empty or unexpectedly short HTML.");
}

for (const phrase of requiredPhrases) {
  if (!appHtml.includes(phrase)) {
    throw new Error(`Prerendered HTML is missing expected page text: ${phrase}`);
  }
}

const html = template.replace(placeholder, `<div id="root">${appHtml}</div>`);
fs.writeFileSync(templatePath, html);

const written = fs.readFileSync(templatePath, "utf8");
if (written.includes(placeholder) || !written.includes("Navya Choudhari is a")) {
  throw new Error("Failed to write prerendered homepage HTML.");
}

console.log(`Prerendered homepage into dist/index.html (${appHtml.length} chars of page HTML).`);
