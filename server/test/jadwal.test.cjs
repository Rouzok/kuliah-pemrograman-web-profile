const assert = require('node:assert/strict');
const { afterEach, beforeEach, test } = require('node:test');
const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('../dist/app.module');

const senin = { hari: 'Senin', mataKuliah: 'Pemrograman Web', jam: '08:00' };
const selasa = { hari: 'Selasa', mataKuliah: 'Basis Data', jam: '10:00' };
let app;
let url;

beforeEach(async () => {
  app = await NestFactory.create(AppModule, { logger: false });
  await app.listen(0, '127.0.0.1');
  url = `${await app.getUrl()}/api/jadwal`;
});

afterEach(async () => {
  await app.close();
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

  await get([senin, selasa]);
  await get([senin], '/sENiN');
  await get([selasa], '/SELASA');
  await get([], '/Rabu');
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
  assert.deepEqual(body.message.sort(), [
    'hari must be a non-blank string',
    'jam must be a non-blank string',
    'mataKuliah must be a non-blank string',
  ]);

  await get([]);
  await get([], '/senin');
});
