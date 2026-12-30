import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailtoHref, validateContactForm } from './contact';

test('validateContactForm rejects empty or invalid fields', () => {
  const errors = validateContactForm({
    name: ' ',
    email: 'invalid-email',
    subject: '',
    message: 'Too short',
  });

  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.subject);
  assert.ok(errors.message);
});

test('validateContactForm passes valid input', () => {
  const errors = validateContactForm({
    name: 'Priya Nair',
    email: 'priya@example.com',
    subject: 'Demand Gen Role',
    message: 'Hi Adwaith, we would like to discuss a demand generation role.',
  });

  assert.deepEqual(errors, {});
});

test('buildMailtoHref encodes spaces cleanly as %20 for mail clients', () => {
  const href = buildMailtoHref('adwaithchandrenadwaith@gmail.com', {
    name: 'Priya Nair',
    email: 'priya@example.com',
    subject: 'Demand Gen Opportunity',
    message: 'Let us connect regarding a role.',
  });

  assert.ok(href.startsWith('mailto:adwaithchandrenadwaith@gmail.com?'));
  assert.ok(href.includes('Demand%20Gen%20Opportunity'));
  assert.equal(href.includes('+'), false);
});
