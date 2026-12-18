import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1473", porta: 14730 });
});

test("GET /api/demo returns the fictional pairs", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.pairs.length, 6);
  assert.equal(d.fictional, true);
});

test("POST /api/split evaluates a pair", async () => {
  const r = await fetch(`${baseUrl}/api/split`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "Test", aperture_mm: 127, separation_arcsec: 4.6, magnitudes: [4.2, 4.8], seeing_arcsec: 2, focal_mm: 1000, eyepiece_mm: 10 }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.verdict, "split");
  assert.equal(d.magnification, 100);
  assert.equal(d.apertureTable.length, 8);
});

test("POST /api/split accepts {pairs:[...]} and rejects invalid input", async () => {
  const ok = await fetch(`${baseUrl}/api/split`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ pairs: [{ aperture_mm: 80, separation_arcsec: 2, magnitudes: [5, 5.5] }] }),
  });
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).pairs.length, 1);
  const bad = await fetch(`${baseUrl}/api/split`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/split`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ aperture_mm: -5 }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual reticle page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1473"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
