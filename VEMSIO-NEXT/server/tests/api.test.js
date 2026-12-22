import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import request from 'supertest';
import mongoose from 'mongoose';
import { createApp } from '../src/app.js';

const app = createApp();
after(async () => { await mongoose.disconnect(); });

test('health endpoint reports API and optional database status', async () => {
  const response = await request(app).get('/api/health').expect(200);
  assert.equal(response.body.status, 'ok');
  assert.ok(['not_configured', 'unavailable', 'connected'].includes(response.body.database));
  assert.equal(response.headers['x-powered-by'], undefined);
});

test('unknown API paths return a JSON 404', async () => {
  const response = await request(app).get('/api/unknown').expect(404);
  assert.deepEqual(response.body, { error: 'Not found' });
});

test('contact API rejects invalid data with field errors', async () => {
  const response = await request(app).post('/api/contact').send({ name: '', email: 'bad', phone: 'x', message: 'short', consent: false }).expect(400);
  assert.equal(response.body.error, 'Please check the form fields.');
  assert.ok(response.body.fields.some(field => field.field === 'email'));
});

test('contact API never reports success when persistence is unavailable', async () => {
  const response = await request(app).post('/api/contact').send({
    name: 'Test Person', email: 'test@example.com', phone: '+91 9876543210',
    message: 'Please contact me about mapping.', consent: true,
  }).expect(503);
  assert.match(response.body.error, /temporarily unavailable/i);
});

test('CORS rejects an origin outside the configured allowlist', async () => {
  const response = await request(app).get('/api/health').set('Origin', 'https://unapproved.example').expect(403);
  assert.deepEqual(response.body, { error: 'Origin not allowed' });
});

test('oversized JSON bodies receive a safe 413 response', async () => {
  const response = await request(app).post('/api/contact').set('Content-Type', 'application/json').send(JSON.stringify({ payload: 'x'.repeat(25_000) })).expect(413);
  assert.deepEqual(response.body, { error: 'Request body too large' });
});
