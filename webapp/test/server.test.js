const assert = require("node:assert/strict");
const test = require("node:test");
const { createServer } = require("../server");

function listen(server) {
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolve(`http://${address.address}:${address.port}`);
    });
  });
}

test("health endpoint returns service status", async (t) => {
  const server = createServer();
  const baseUrl = await listen(server);
  t.after(() => server.close());

  const response = await fetch(`${baseUrl}/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.service, "software-automation-tools-webapp");
  assert.equal(body.status, "ok");
  assert.match(body.timestamp, /^\d{4}-\d{2}-\d{2}T/);
});

test("home page is served", async (t) => {
  const server = createServer();
  const baseUrl = await listen(server);
  t.after(() => server.close());

  const response = await fetch(baseUrl);
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /Azure CI\/CD Practice Dashboard/);
});

