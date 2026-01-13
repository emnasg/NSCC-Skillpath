import cors from 'cors';
import { config } from './env.js';

export const corsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = [config.cors.origin];

    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};

export default cors(corsOptions);

