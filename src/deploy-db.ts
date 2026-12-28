/**
 * Prepares the production database. Vercel runs this before every build (see
 * `vercel-build` in package.json):
 *
 * 1. applies the pending migrations from `src/migrations`
 * 2. makes the one admin account match ADMIN_EMAIL / ADMIN_PASSWORD
 */
import { getPayload, type Payload } from "payload";

import config from "../payload.config";
import { migrations } from "./migrations";

async function migrate(payload: Payload) {
  // On a brand-new database the table does not exist yet, so nothing has been applied.
  const applied = await payload
    .find({ collection: "payload-migrations", pagination: false })
    .then(({ docs }) => docs)
    .catch(() => []);
  const pending = migrations.filter(({ name }) => !applied.some((row) => row.name === name));
  if (pending.length === 0) return;

  // With this marker Payload asks a yes/no question, and unanswered it skips the migration silently.
  if (applied.some((row) => row.batch === -1)) {
    throw new Error(
      `Pending: ${pending.map(({ name }) => name).join(", ")}. The database also has a "dev" row ` +
        "(batch -1) in payload_migrations, left by an old local dev or seed run. " +
        "See “Deploying” in README.md.",
    );
  }

  await payload.db.migrate();
}

async function syncAdmin(payload: Payload) {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const { docs: users } = await payload.find({
    collection: "users",
    pagination: false,
    sort: "createdAt",
  });

  if (!email || !password) {
    // With no account at all, the admin panel would let the first visitor register.
    if (users.length === 0) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD.");
    console.warn("ADMIN_EMAIL / ADMIN_PASSWORD not set: the existing admin account is unchanged.");
    return;
  }

  const admin = users.find((user) => user.email === email) ?? users[0];
  const data = { email, password };
  if (admin) await payload.update({ collection: "users", id: admin.id, data });
  else await payload.create({ collection: "users", data });

  console.log("Admin account synced.");
  if (users.length > 1) console.warn(`${users.length} accounts exist; only one was synced.`);
}

try {
  const payload = await getPayload({ config });
  await migrate(payload);
  await syncAdmin(payload);
  process.exit(0);
} catch (error) {
  console.error("Database preparation failed:", error);
  process.exit(1);
}
