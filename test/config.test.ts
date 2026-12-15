import { describe, expect, test } from 'bun:test';
import { DEFAULT_HOST, DEFAULT_PORT, parseServerConfig } from '../src/config';

describe('parseServerConfig', () => {
  test('returns default host and port 3000 when env vars are omitted', () => {
    const config = parseServerConfig({});
    expect(config).toEqual({
      port: DEFAULT_PORT,
      hostname: DEFAULT_HOST,
    });
  });

  test('parses valid PORT and HOST overrides with whitespace trimmed', () => {
    const config = parseServerConfig({
      PORT: ' 8080 ',
      HOST: ' 127.0.0.1 ',
    });
    expect(config).toEqual({
      port: 8080,
      hostname: '127.0.0.1',
    });
  });

  test('falls back to defaults when env values are empty strings', () => {
    const config = parseServerConfig({ PORT: '   ', HOST: '' });
    expect(config).toEqual({
      port: DEFAULT_PORT,
      hostname: DEFAULT_HOST,
    });
  });

  test('rejects invalid port values', () => {
    for (const invalidPort of ['0', '-1', '65536', '3000.5', 'abc', '3000px']) {
      expect(() => parseServerConfig({ PORT: invalidPort })).toThrow(RangeError);
    }
  });
});
