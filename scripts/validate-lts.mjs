import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../lib/lts.ts", import.meta.url), "utf8");
const expectedIds = ["hello", "variables", "calculator", "inventory", "report", "collections", "modules"];
const expectedLevels = ["Simple", "Moyen", "Complexe", "Annexe"];

for (const id of expectedIds) {
  assert.match(source, new RegExp(`id: "${id}"`), `example LTS manquant : ${id}`);
}
for (const level of expectedLevels) {
  assert.match(source, new RegExp(`level: "${level}"`), `niveau LTS manquant : ${level}`);
}
assert.equal((source.match(/level: "/g) ?? []).length, expectedIds.length, "nombre d'exemples LTS inattendu");

console.log(`LTS : ${expectedIds.length} exemples et ${expectedLevels.length} niveaux validés.`);
