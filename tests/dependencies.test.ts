import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { once } from "node:events";
import test from "node:test";
import express from "express";
import nodemailer from "nodemailer";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactMessageSchema,
  digitalRegistrationSchema,
  insertRegistrationSchema,
  insertUserSchema,
  updateRegistrationSchema,
} from "../shared/schema";

test("lockfile keeps all affected dependency copies above the security baseline", async () => {
  const minimums: Record<string, string> = {
    "@babel/core": "7.29.6",
    "body-parser": "2.4.0",
    "brace-expansion": "2.1.7",
    browserslist: "4.28.7",
    "follow-redirects": "1.16.1",
    lodash: "4.18.0",
    nodemailer: "10.1.4",
    "path-to-regexp": "8.4.0",
    "postcss-selector-parser": "7.1.6",
    qs: "6.16.0",
    zod: "4.6.6",
  };
  const lock = JSON.parse(await readFile("package-lock.json", "utf8"));
  for (const [name, minimum] of Object.entries(minimums)) {
    const copies = Object.entries(lock.packages).filter(([path]) =>
      path.endsWith(`node_modules/${name}`),
    );
    assert.ok(copies.length > 0, `${name} must be checked`);
    for (const [path, entry] of copies) {
      const version = (entry as { version: string }).version;
      const actual = version.split(".").map(Number);
      const floor = minimum.split(".").map(Number);
      const difference = actual.map((part, index) => part - floor[index]).find((part) => part !== 0) ?? 0;
      assert.ok(difference >= 0 && !version.includes("-"), `${path}: ${version} must be >= ${minimum}`);
    }
  }
});

test("lockfile tarballs are portable to GitHub-hosted build runners", async () => {
  const lock = JSON.parse(await readFile("package-lock.json", "utf8"));
  for (const [path, entry] of Object.entries(lock.packages)) {
    const resolved = (entry as { resolved?: string }).resolved;
    if (resolved) {
      assert.equal(new URL(resolved).origin, "https://registry.npmjs.org", `${path} must use the public registry`);
    }
  }
});

const registration = {
  program: "Group",
  playerFirstName: " Player ",
  playerLastName: "Example",
  playerDob: "2015-01-01",
  playerGender: "Other",
  parentFirstName: "Parent",
  parentLastName: "Example",
  parentEmail: "parent@example.com",
  parentPhone: "5551234567",
  parentAddress: "1 Example Street",
};

test("Zod and Drizzle schemas retain parsing, defaults, and partial updates", () => {
  assert.equal(insertUserSchema.safeParse({ username: "player", password: "example-password" }).success, true);
  assert.equal(insertUserSchema.safeParse({ username: 123 }).success, false);
  const parsed = digitalRegistrationSchema.parse(registration);
  assert.equal(parsed.playerFirstName, "Player");
  assert.equal(digitalRegistrationSchema.safeParse({ ...registration, parentEmail: "invalid" }).success, false);
  const admin = insertRegistrationSchema.parse({ name: "Player", program: "Group", date: "2026-10-24" });
  assert.equal(admin.status, "Pending");
  assert.equal(admin.payment, "Unpaid");
  assert.equal(updateRegistrationSchema.safeParse({ payment: "Paid" }).success, true);
  assert.equal(contactMessageSchema.safeParse({ name: "Parent", email: "parent@example.com", message: "Question" }).success, true);
  assert.equal(contactMessageSchema.safeParse({ name: "", email: "invalid", message: "" }).success, false);
});

test("booking form resolver accepts valid registrations and returns field errors", async () => {
  const resolver = zodResolver(digitalRegistrationSchema);
  const options = { fields: {}, shouldUseNativeValidation: false };
  const valid = await resolver(registration, undefined, options);
  assert.deepEqual(valid.errors, {});
  assert.equal(valid.values.playerFirstName, "Player");
  const invalid = await resolver({ ...registration, parentEmail: "invalid" }, undefined, options);
  assert.ok(invalid.errors.parentEmail?.message);
});

test("Nodemailer composes notifications without contacting a mail server", async () => {
  const transport = nodemailer.createTransport({ streamTransport: true, buffer: true });
  const result = await transport.sendMail({
    from: "app@example.com",
    to: "recipient@example.com",
    replyTo: "parent@example.com",
    subject: "Registration notification",
    text: "New registration received",
  });
  assert.deepEqual(result.envelope.to, ["recipient@example.com"]);
  assert.match(result.message.toString(), /Reply-To: parent@example.com/);
  assert.match(result.message.toString(), /New registration received/);
  transport.close();
});

test("Express parses JSON, compressed bodies, forms, and parameterized routes", async () => {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.post("/items/:id", (req, res) => res.json({ id: req.params.id, body: req.body }));
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  try {
    const address = server.address();
    assert.ok(address && typeof address !== "string");
    const url = `http://127.0.0.1:${address.port}/items/example`;
    for (const compressed of [false, true]) {
      const body = JSON.stringify({ name: "Player" });
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(compressed ? { "Content-Encoding": "gzip" } : {}) },
        body: compressed ? gzipSync(body) : body,
      });
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { id: "example", body: { name: "Player" } });
    }
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "player[name]=Example",
    });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { id: "example", body: { player: { name: "Example" } } });
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
