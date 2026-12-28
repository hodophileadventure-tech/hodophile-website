import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";

import { winterJeepPerPerson, winterPackages } from "./winter-packages";

test("winter packages keep the approved prices", () => {
  assert.deepEqual(winterPackages.map((item) => [item.slug, item.quadPerPerson, item.coupleTotal]), [
    ["swat-3-days", 17000, 40000],
    ["kashmir-3-days", 17000, 40000],
    ["swat-shogran-kashmir-7-days", 35000, 90000],
    ["hunza-5-days", 28000, 65000],
    ["skardu-6-days", 32000, 75000],
    ["hunza-skardu-8-days", 42000, 90000],
  ]);
  assert.equal(winterJeepPerPerson, 2500);
});

test("every winter package has one plan entry per day and an existing photo", () => {
  assert.equal(new Set(winterPackages.map((item) => item.slug)).size, winterPackages.length);
  for (const item of winterPackages) {
    assert.equal(item.itinerary.length, item.days, item.slug);
    assert.ok(item.slug.endsWith(`${item.days}-days`), item.slug);
    assert.ok(existsSync(resolve(process.cwd(), "public", item.image.slice(1).split("?")[0])), `missing image for ${item.slug}`);
  }
});
