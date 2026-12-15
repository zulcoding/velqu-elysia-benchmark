import { createApp } from './app';
import { parseServerConfig } from './config';

export const app = createApp();

if (import.meta.main) {
  const config = parseServerConfig(process.env);

  app.listen({
    port: config.port,
    hostname: config.hostname,
  });

  console.log(
    `Velqu Elysia 2 server listening on http://${config.hostname}:${config.port}`,
  );

  const shutdown = async () => {
    await app.stop();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
