import app from './app';
import { connectDB } from './config/db';
import { env } from './config/env';

const start = async () => {
  await connectDB();
  app.listen(env.port, () => {
    console.log(`Server running on ${env.port}`);
  });
};

start().catch((error) => {
  console.error('Startup error', error);
  process.exit(1);
});
