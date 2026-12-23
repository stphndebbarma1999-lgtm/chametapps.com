#!/usr/bin/env node

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const blogDir = join(root, "src", "content", "blog");
const routesFile = readFileSync(join(root, "src", "lib", "routes.ts"), "utf8");
const errors = [];

const files = readdirSync(blogDir).filter((name) => name.endsWith(".ts") && name !== "index.ts");
const slugs = new Set();

for (const file of files) {
  const text = readFileSync(join(blogDir, file), "utf8");
  const slug = text.match(/slug:\s*"([^"]+)"/)?.[1];
  if (!slug) {
    errors.push(`${file}: missing slug`);
    continue;
  }
  if (slugs.has(slug)) errors.push(`${file}: duplicate slug ${slug}`);
  slugs.add(slug);

  for (const field of ["published", "updated", "readingMinutes", "excerpt", "keywords", "quickAnswer", "sections", "faqs", "related"]) {
    if (!new RegExp(`\\b${field}:`).test(text)) errors.push(`${file}: missing ${field}`);
  }

  if (!routesFile.includes(`/blog/${slug}/`)) {
    errors.push(`${file}: slug has no matching route in routes.ts`);
  }

  if (/certified chamet agency|we (?:are|are a) certified/i.test(text)) {
    errors.push(`${file}: unsupported certification claim`);
  }
}

console.log(`Checked ${files.length} published blog content files.`);
if (errors.length) {
  console.log(`\n${errors.length} problem(s):\n- ` + errors.join("\n- "));
  process.exit(1);
}
console.log("Editorial publication checks passed.");
