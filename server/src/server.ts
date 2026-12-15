import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';

async function bootstrap(): Promise<void> {
  await connectDatabase();

  const app = createApp();

  app.listen(env.PORT, () => {
    console.info(
      `[Server] The Visarg Galaxy API listening on http://localhost:${env.PORT} (${env.NODE_ENV})`
    );
  });
}

bootstrap().catch((error) => {
  console.error('[Server] Fatal startup failure:', error);
  process.exit(1);
});
