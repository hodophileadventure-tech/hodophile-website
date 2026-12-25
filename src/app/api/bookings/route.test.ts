import assert from "node:assert/strict";
import test from "node:test";
import { NextRequest } from "next/server";

import { GET, POST } from "./route";

test("bookings cannot be read or created without the admin key", async () => {
  const url = "http://localhost/api/bookings?phone=03000000000";
  assert.equal((await GET(new NextRequest(url))).status, 401);
  assert.equal((await POST(new NextRequest(url, { method: "POST", body: "{}" }))).status, 401);
});
