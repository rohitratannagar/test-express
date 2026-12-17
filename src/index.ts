import { createApp } from './app';
import { logger } from './middleware/requestLogger';

const port = Number(process.env.PORT ?? '3000');

const app = createApp();

app.listen(port, () => {
  logger.info({ port, service: 'express-demo' }, 'service listening');
});
