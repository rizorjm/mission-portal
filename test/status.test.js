const { getStatus } = require('../src/status');

test('service name is correct', () => {
  expect(getStatus().service).toBe('Mission Portal');
});

test('banner is present', () => {
  expect(getStatus().banner).toBeTruthy();
});

test('release readiness check', () => {
  const state = process.env.DEMO_FAIL === 'true' ? 'degraded' : getStatus().status;
  expect(state).toBe('operational');
});
