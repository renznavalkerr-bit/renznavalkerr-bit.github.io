/* Tests for the Vercel functions in api/. Run: node --test tools/ */
const test = require("node:test"), assert = require("node:assert");
const path = require("path");

// Fake Vercel req/res and a stubbed fetch that records calls.
function call(handler, { method = "POST", body = {}, query = {} } = {}) {
  return new Promise((done) => {
    const res = { statusCode: 200, headers: {}, setHeader(k, v) { this.headers[k] = v; },
      status(c) { this.statusCode = c; return this; }, json(o) { done({ status: this.statusCode, body: o }); return this; } };
    handler({ method, body, query, headers: {} }, res);
  });
}
function stubFetch(reply = { ok: true, status: 200, json: async () => ({ id: "x" }) }) {
  const calls = []; global.fetch = async (url, opts) => { calls.push({ url, opts }); return typeof reply === "function" ? reply(url, opts) : reply; }; return calls;
}
const load = (f) => { delete require.cache[require.resolve(path.join(__dirname, "..", "api", f))]; return require(path.join(__dirname, "..", "api", f)); };

test("enquiry: GET is not allowed", async () => {
  const r = await call(load("enquiry.js"), { method: "GET" }); assert.equal(r.status, 405);
});
test("enquiry: name and message are required", async () => {
  process.env.RESEND_API_KEY = "k"; stubFetch();
  assert.equal((await call(load("enquiry.js"), { body: { name: "", msg: "hi" } })).status, 400);
  assert.equal((await call(load("enquiry.js"), { body: { name: "A", msg: "  " } })).status, 400);
});
test("enquiry: over-long fields are rejected", async () => {
  process.env.RESEND_API_KEY = "k"; const calls = stubFetch();
  assert.equal((await call(load("enquiry.js"), { body: { name: "A", msg: "x".repeat(5001) } })).status, 400);
  assert.equal(calls.length, 0);
});
test("enquiry: honeypot filled looks like success but sends nothing", async () => {
  process.env.RESEND_API_KEY = "k"; const calls = stubFetch();
  const r = await call(load("enquiry.js"), { body: { name: "Bot", msg: "spam", company: "x" } });
  assert.deepEqual([r.status, r.body.ok, calls.length], [200, true, 0]);
});
test("enquiry: 503 when the mail key is not set", async () => {
  delete process.env.RESEND_API_KEY; stubFetch();
  assert.equal((await call(load("enquiry.js"), { body: { name: "A", msg: "hi" } })).status, 503);
});
test("enquiry: valid message is sent once via Resend with reply_to", async () => {
  process.env.RESEND_API_KEY = "k"; const calls = stubFetch();
  const r = await call(load("enquiry.js"), { body: { name: "Ana", email: "ana@shop.co", msg: "Need flows" } });
  assert.equal(r.status, 200); assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.resend.com/emails");
  const sent = JSON.parse(calls[0].opts.body);
  assert.equal(sent.reply_to, "ana@shop.co"); assert.ok(sent.text.includes("Need flows"));
  assert.equal(calls[0].opts.headers.Authorization, "Bearer k");
});
test("enquiry: a bad email address is not used as reply_to", async () => {
  process.env.RESEND_API_KEY = "k"; const calls = stubFetch();
  await call(load("enquiry.js"), { body: { name: "Ana", email: "not an email\nBcc: x", msg: "hi" } });
  assert.equal(JSON.parse(calls[0].opts.body).reply_to, undefined);
});
test("enquiry: Resend failure gives 502 so the page falls back", async () => {
  process.env.RESEND_API_KEY = "k"; stubFetch({ ok: false, status: 500, json: async () => ({}) });
  assert.equal((await call(load("enquiry.js"), { body: { name: "A", msg: "hi" } })).status, 502);
});

module.exports = { call, stubFetch, load };
