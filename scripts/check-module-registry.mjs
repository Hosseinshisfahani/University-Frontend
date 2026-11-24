import fs from "node:fs";

const data = JSON.parse(fs.readFileSync(new URL("../module-registry.json", import.meta.url), "utf8"));
const expected = ["content", "reviews", "forms", "shop", "lms", "booking"];
const ids = data.modules.map((item) => item.id);
if (JSON.stringify(ids) !== JSON.stringify(expected)) {
  console.error("module-registry.json ids drifted from the 1A contract");
  process.exit(1);
}
for (const item of data.modules) {
  if (!item.prefix || typeof item.ready !== "boolean" || !Array.isArray(item.legacy_prefixes)) {
    console.error(`invalid module descriptor: ${item.id}`);
    process.exit(1);
  }
}
console.log("module-registry.json contract ok");
