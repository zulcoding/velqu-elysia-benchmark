export interface ServerConfig {
  readonly port: number;
  readonly hostname: string;
}

export const DEFAULT_PORT = 3000;
export const DEFAULT_HOST = '0.0.0.0';

/**
 * Parses and validates runtime server configuration from environment variables.
 * Defaults to 0.0.0.0:3000 for immediate execution with `bun run src/index.ts`.
 */
export function parseServerConfig(
  env: Record<string, string | undefined> = process.env,
): ServerConfig {
  const rawPort = env.PORT?.trim();
  let port = DEFAULT_PORT;

  if (rawPort !== undefined && rawPort !== '') {
    if (!/^\d+$/.test(rawPort)) {
      throw new RangeError(`Invalid PORT "${rawPort}": expected an integer between 1 and 65535.`);
    }
    const parsed = Number.parseInt(rawPort, 10);
    if (parsed < 1 || parsed > 65535) {
      throw new RangeError(`Invalid PORT "${rawPort}": expected an integer between 1 and 65535.`);
    }
    port = parsed;
  }

  const rawHost = env.HOST?.trim();
  const hostname = rawHost && rawHost.length > 0 ? rawHost : DEFAULT_HOST;

  return { port, hostname };
}
