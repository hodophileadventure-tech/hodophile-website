import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import { sendLeadToScript } from "./lead-delivery";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

function stubFetch(...replies: Array<Response | Error>) {
  let calls = 0;
  globalThis.fetch = (async () => {
    const reply = replies[Math.min(calls, replies.length - 1)];
    calls += 1;
    if (reply instanceof Error) throw reply;
    return reply.clone();
  }) as typeof fetch;
  return () => calls;
}

test("a temporary failure is retried until the lead arrives", async () => {
  const calls = stubFetch(new Response("busy", { status: 503 }), new Response('{"success":true}'));
  assert.equal(await sendLeadToScript("https://example.test", {}), true);
  assert.equal(calls(), 2);
});

test("a timeout is not retried, so the sheet cannot get the same lead twice", async () => {
  const calls = stubFetch(Object.assign(new Error("slow"), { name: "TimeoutError" }));
  assert.equal(await sendLeadToScript("https://example.test", {}), false);
  assert.equal(calls(), 1);
});

test("a rejected lead or a missing address is reported as a failure", async () => {
  stubFetch(new Response('{"success":false}'));
  assert.equal(await sendLeadToScript("https://example.test", {}), false);
  assert.equal(await sendLeadToScript("", {}), false);
});
