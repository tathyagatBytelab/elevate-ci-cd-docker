const { sum } = require('./utils');

test('sum adds numbers correctly', () => {
  expect(sum(1, 2)).toBe(3);
});
