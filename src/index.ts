import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import authRouter from './routes/api-auth';
import signalRouter from './routes/api-signal';
import { RequestContext } from '@mikro-orm/core';
import { initORM } from './orm';
import cors from 'cors'; 
import './types/express';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
app.use(express.json());
app.use(cors())

const startServer = async () => {
  const orm = await initORM();

  app.use((req, res, next) => {
    RequestContext.create(orm.em, next);
  });


  // Register routes
  app.use('/api', authRouter);
  app.use('/api/signal', signalRouter);

  app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'OK' });
  });

  // Start listening
  app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
  });

  // // Graceful shutdown
  // process.on('SIGINT', async () => {
  //   console.log('🔻 Closing MikroORM...');
  //   await orm.close(true);
  //   process.exit(0);
  // });
};

startServer().catch((err) => {
  console.error('❌ Failed to start server:', err);
});

