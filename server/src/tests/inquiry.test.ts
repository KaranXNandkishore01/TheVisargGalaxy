import assert from 'node:assert/strict';
import test from 'node:test';
import { inquirySchema } from '../schemas/inquiry.schema.js';
import { buildBaseOrderId, createOrderSchema } from '../schemas/order.schema.js';
import { createApp } from '../app.js';

test('inquirySchema accepts a valid project inquiry payload', () => {
  const result = inquirySchema.safeParse({
    fullName: 'Aarav Sharma',
    email: 'aarav@example.com',
    company: 'Orbit Labs',
    serviceRequired: 'Generative AI & Agentic Solutions',
    budget: '₹5,000 – ₹10,000',
    timeline: '1–2 Months',
    description:
      'We are looking to build an AI-assisted internal knowledge platform with a modern web interface.',
    website: '',
  });

  assert.equal(result.success, true);
});

test('inquirySchema rejects short descriptions and honeypot spam', () => {
  const shortDesc = inquirySchema.safeParse({
    fullName: 'Aarav',
    email: 'aarav@example.com',
    serviceRequired: 'Brand Identity & Visual Design',
    budget: '₹1,000 – ₹3,000',
    timeline: '1–2 Months',
    description: 'Too short',
  });
  assert.equal(shortDesc.success, false);

  const spam = inquirySchema.safeParse({
    fullName: 'Bot User',
    email: 'bot@example.com',
    serviceRequired: 'Brand Identity & Visual Design',
    budget: '₹1,000 – ₹3,000',
    timeline: '1–2 Months',
    description: 'This is a valid length description for a spam test payload.',
    website: 'https://spam.example.com',
  });
  assert.equal(spam.success, false);
});

test('GET /api/health returns 200 operational status', async () => {
  const app = createApp();
  const server = app.listen(0);
  const address = server.address();
  assert.ok(address && typeof address !== 'string');

  try {
    const res = await fetch(`http://127.0.0.1:${address.port}/api/health`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { success: boolean; service: string };
    assert.equal(body.success, true);
    assert.equal(body.service, 'The Visarg Galaxy API');
  } finally {
    server.close();
  }
});

test('POST /api/inquiries returns 400 on invalid input', async () => {
  const app = createApp();
  const server = app.listen(0);
  const address = server.address();
  assert.ok(address && typeof address !== 'string');

  try {
    const res = await fetch(`http://127.0.0.1:${address.port}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: 'A' }),
    });
    assert.equal(res.status, 400);
    const body = (await res.json()) as { success: boolean };
    assert.equal(body.success, false);
  } finally {
    server.close();
  }
});

test('POST /api/auth/login authenticates valid management credentials and /api/admin/orders requires token', async () => {
  const app = createApp();
  const server = app.listen(0);
  const address = server.address();
  assert.ok(address && typeof address !== 'string');

  try {
    const unauth = await fetch(`http://127.0.0.1:${address.port}/api/admin/orders`);
    assert.equal(unauth.status, 401);

    const badLogin = await fetch(`http://127.0.0.1:${address.port}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'wrong', password: 'wrong' }),
    });
    assert.equal(badLogin.status, 401);

    const goodLogin = await fetch(`http://127.0.0.1:${address.port}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'tvg@mngt_admin', password: '$$Karan2917$$' }),
    });
    assert.equal(goodLogin.status, 200);
    const loginBody = (await goodLogin.json()) as {
      success: boolean;
      data: { token: string; userId: string };
    };
    assert.equal(loginBody.success, true);
    assert.ok(loginBody.data.token.length > 20);
  } finally {
    server.close();
  }
});

test('buildBaseOrderId formats client name and first 6 phone digits as name@123456', () => {
  assert.equal(buildBaseOrderId('Karan Prajapati', '9876543210'), 'Karan@987654');
  assert.equal(buildBaseOrderId('Aarav', '+91 9123456789'), 'Aarav@919123');

  const valid = createOrderSchema.safeParse({
    clientName: 'Karan Prajapati',
    phone: '9876543210',
    email: 'karan@example.com',
    projectName: 'Visarg Launch Portal',
    serviceRequired: 'Full-Stack Web & Software Engineering',
    paymentOption: 'UPI',
    budget: '₹5,000 – ₹10,000',
    timeline: '1–2 Months',
    projectDescription: 'Full-stack web application with interactive 3D hero and admin panel.',
    website: '',
  });
  assert.equal(valid.success, true);
});
