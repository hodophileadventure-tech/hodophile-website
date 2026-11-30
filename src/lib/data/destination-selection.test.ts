import assert from "node:assert/strict";
import { test } from "node:test";

import {
  isDestinationSelectionLocked,
  withRequiredCustomDestinations,
} from "./destination-selection";

test("locks destinations in the other group after a northern or western selection", () => {
  assert.equal(isDestinationSelectionLocked(["Skardu"], "Swat"), true);
  assert.equal(isDestinationSelectionLocked(["Kashmir"], "Fairy Meadows"), true);
  assert.equal(isDestinationSelectionLocked(["Astore"], "Nathia Gali"), true);
});

test("keeps destinations within the selected group and Naran and Shogran available", () => {
  assert.equal(isDestinationSelectionLocked(["Skardu"], "Hunza"), false);
  assert.equal(isDestinationSelectionLocked(["Murree"], "Naran"), false);
  assert.equal(isDestinationSelectionLocked(["Swat"], "Shogran"), false);
  assert.equal(isDestinationSelectionLocked(["Naran", "Shogran"], "Kashmir"), false);
});

test("adds Malam Jabba with Swat and removes it when Swat is absent", () => {
  assert.deepEqual(withRequiredCustomDestinations(["Swat"]), ["Swat", "Malam Jabba"]);
  assert.deepEqual(withRequiredCustomDestinations(["Malam Jabba", "Kashmir"]), ["Kashmir"]);
});

test("requires Balakot between Swat and Kashmir and removes it if either is absent", () => {
  assert.deepEqual(
    withRequiredCustomDestinations(["Swat", "Kashmir"]),
    ["Swat", "Malam Jabba", "Balakot", "Kashmir"],
  );
  assert.deepEqual(
    withRequiredCustomDestinations(["Kashmir", "Swat"]),
    ["Kashmir", "Balakot", "Swat", "Malam Jabba"],
  );
  assert.deepEqual(withRequiredCustomDestinations(["Swat", "Balakot"]), ["Swat", "Malam Jabba"]);
});
