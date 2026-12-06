require('dotenv/config');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { afterEach, beforeEach, test } = require('node:test');
const { NestFactory } = require('@nestjs/core');
const { Pool } = require('pg');
const { AppModule } = require('../dist/app.module');

const senin = { hari: 'Senin', mataKuliah: 'Pemrograman Web', jam: '08:00' };
const selasa = { hari: 'Selasa', mataKuliah: 'Basis Data', jam: '10:00' };
let app;
let url;
let pool;
let schema;
const databaseUrl = process.env.DATABASE_URL;
const migration = readFileSync(join(__dirname, '../prisma/migrations/20261206202915_init/migration.sql'), 'utf8');

beforeEach(async () => {
  assert.ok(databaseUrl, 'Set DATABASE_URL in server/.env to run the PostgreSQL tests');
  const testSchema = 'jadwal_test_' + randomUUID().replaceAll('-', '');
  pool = new Pool({ connectionString: databaseUrl });
  await pool.query('CREATE SCHEMA "' + testSchema + '"');
  schema = testSchema;
  await pool.query('SET LOCAL search_path TO "' + schema + '"; ' + migration);
  const testUrl = new URL(databaseUrl);
  testUrl.searchParams.set('schema', schema);
  process.env.DATABASE_URL = testUrl.href;
  await startApp();
});

async function startApp() {
  app = await NestFactory.create(AppModule, { logger: false, abortOnError: false });
  await app.listen(0, '127.0.0.1');
  url = `${await app.getUrl()}/api/jadwal`;
}

afterEach(async () => {
  try {
    await app?.close();
  } finally {
    try {
      if (schema) await pool.query('DROP SCHEMA "' + schema + '" CASCADE');
    } finally {
      await pool?.end();
      if (databaseUrl) process.env.DATABASE_URL = databaseUrl;
      app = pool = schema = undefined;
    }
  }
});

async function get(expected, path = '') {
  const response = await fetch(url + path);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), expected);
}

function post(entry) {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  });
}

test('starts empty, creates schedules, and filters by day regardless of case', async () => {
  await get([]);
  for (const entry of [senin, selasa]) {
    const response = await post(entry);
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), entry);
  }

  await app.close();
  app = undefined;
  await startApp();
  await get([senin, selasa]);
  await get([senin], '?limit=1');
  await get([selasa], '?page=2&limit=1');
  await get([senin, selasa], '?page=1');
  await get([], '?page=3&limit=1');
  await get([senin], '/sENiN');
  await get([selasa], '/SELASA');
  await get([], '/Rabu');
  await get([], '/%25');
});

test('rejects invalid pagination parameters', async () => {
  const invalidQueries = ['page=0', 'limit=-1', 'page=1.5', 'limit=no', 'limit=', 'page=214748366&limit=10', 'limit=2147483648'];
  for (const query of invalidQueries) {
    const response = await fetch(url + '?' + query);
    assert.equal(response.status, 400, query);
  }
});

test('rejects omitted, empty, whitespace-only, and non-string fields', async () => {
  for (const field of Object.keys(senin)) {
    for (const value of [undefined, '', ' \t\n', 42, null]) {
      const response = await post({ ...senin, [field]: value });
      assert.equal(response.status, 400, `${field} = ${JSON.stringify(value)}`);
      const body = await response.json();
      assert.deepEqual(body.message, [`${field} must be a non-blank string`]);
    }
  }

  const response = await post({ hari: '', mataKuliah: '', jam: '' });
  assert.equal(response.status, 400);
  const body = await response.json();
  assert.equal(body.statusCode, 400);
  assert.deepEqual(body.message.sort(), ['hari must be a non-blank string', 'jam must be a non-blank string', 'mataKuliah must be a non-blank string']);

  await get([]);
  await get([], '/senin');
});
