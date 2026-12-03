import { isKeepAliveTime } from './keep-alive-hours';

describe('isKeepAliveTime', () => {
  it.each([
    ['2026-12-03T06:59:59+09:00', false],
    ['2026-12-03T07:00:00+09:00', true],
    ['2026-12-03T17:59:59+09:00', true],
    ['2026-12-03T18:00:00+09:00', false],
    ['2026-12-03T00:30:00+09:00', false],
  ])('%s -> %s', (time, expected) => {
    expect(isKeepAliveTime(new Date(time))).toBe(expected);
  });
});
