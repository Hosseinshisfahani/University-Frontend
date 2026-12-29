import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";

const root = new URL("../", import.meta.url);

try {
  const contract = JSON.parse(
    readFileSync(new URL("module-registry.json", root), "utf8"),
  );
  assert.ok(Array.isArray(contract?.modules), "modules must be an array");

  const ids = new Set();
  const prefixes = new Set();
  const routePattern = /^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/;

  for (const [index, module] of contract.modules.entries()) {
    const label = `modules[${index}]`;
    assert.ok(module && typeof module === "object", `${label} must be an object`);
    assert.ok(
      typeof module.id === "string" && /^[a-z][a-z0-9_-]*$/.test(module.id),
      `${label}.id must be a module identifier`,
    );
    assert.ok(!ids.has(module.id), `duplicate module id: ${module.id}`);
    ids.add(module.id);

    assert.ok(
      typeof module.prefix === "string" && routePattern.test(module.prefix),
      `${module.id}.prefix must be a relative route prefix`,
    );
    assert.ok(!prefixes.has(module.prefix), `duplicate module prefix: ${module.prefix}`);
    prefixes.add(module.prefix);

    assert.equal(typeof module.ready, "boolean", `${module.id}.ready must be a boolean`);
    assert.ok(
      Array.isArray(module.legacy_prefixes) &&
        module.legacy_prefixes.every(
          (prefix) => typeof prefix === "string" && routePattern.test(prefix),
        ),
      `${module.id}.legacy_prefixes must be an array of relative route prefixes`,
    );
    assert.equal(
      new Set(module.legacy_prefixes).size,
      module.legacy_prefixes.length,
      `${module.id}.legacy_prefixes contains duplicates`,
    );

    if (module.ready) {
      const directory = new URL(`modules/${module.id}/`, root);
      assert.ok(
        statSync(directory, { throwIfNoEntry: false })?.isDirectory(),
        `ready module ${module.id} is missing its modules/${module.id}/ directory`,
      );
    }
  }

  console.log(`module-registry.json is valid (${ids.size} modules).`);
} catch (error) {
  console.error(`Module registry check failed: ${error.message}`);
  process.exitCode = 1;
}
