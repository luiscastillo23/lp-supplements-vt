import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getNextIndex,
  getPrevIndex,
  validateEmail,
  validateContactForm,
  filterSearchEntries,
} from './siteLogic';

test('carousel index helpers wrap cleanly in both directions', () => {
  assert.equal(getNextIndex(0, 3), 1);
  assert.equal(getNextIndex(2, 3), 0);
  assert.equal(getPrevIndex(0, 3), 2);
  assert.equal(getPrevIndex(1, 3), 0);
  assert.equal(getNextIndex(0, 0), 0);
});

test('validateEmail rejects empty or malformed addresses and accepts valid emails', () => {
  assert.equal(validateEmail('').valid, false);
  assert.equal(validateEmail('not-an-email').valid, false);
  assert.equal(validateEmail('alvera@mail.com').valid, true);
  assert.equal(validateEmail('  hello@alvera.bio  ').valid, true);
});

test('validateContactForm validates all required fields', () => {
  const emptyResult = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const validResult = validateContactForm({
    name: 'Elena Rostova',
    email: 'elena@clinic.org',
    message: 'Interested in wholesale formulation samples.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('filterSearchEntries matches across title, description, and category', () => {
  const entries = [
    {
      id: '1',
      category: 'Service',
      title: 'Lab Testing',
      description: 'Third-party potency assays',
      href: '#services',
    },
    {
      id: '2',
      category: 'Journal',
      title: 'How to Read a Supplement Label',
      description: 'Guide to transparent dosing',
      href: '#journal',
    },
  ];

  assert.equal(filterSearchEntries(entries, '').length, 2);
  assert.equal(filterSearchEntries(entries, 'potency').length, 1);
  assert.equal(filterSearchEntries(entries, 'journal')[0].id, '2');
  assert.equal(filterSearchEntries(entries, 'nonexistent').length, 0);
});
