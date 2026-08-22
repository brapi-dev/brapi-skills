import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("../skills/", import.meta.url);
const errors = [];

const walk = async (directory) => {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(path);
      continue;
    }
    if (!entry.name.endsWith(".md")) continue;

    const content = await readFile(path, "utf8");
    const fenceCount = content
      .split("\n")
      .filter((line) => /^(?:```|~~~)/.test(line.trim())).length;
    if (fenceCount % 2 !== 0) {
      errors.push(`${path}: unclosed fenced code block`);
    }

    if (entry.name === "SKILL.md" && !content.startsWith("---\n")) {
      errors.push(`${path}: missing Agent Skills frontmatter`);
    }
  }
};

await walk(root.pathname);

if (errors.length > 0) {
  for (const error of errors) console.error(error);
  process.exit(1);
}

console.log("Validated Agent Skills Markdown and code fences.");
