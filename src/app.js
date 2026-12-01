import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';

import userRoutes from './routes/user.routes.js';
import loginRoutes from './routes/login.routes.js';
import timeTrackingRoutes from './routes/timeTracking.routes.js';
import profileRoutes from './routes/profile.routes.js';

const app = express();
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use(helmet());
app.use(cors({
  origin: 'http://localhost:4200'
}));
app.use(express.json({
  limit: '10mb'
}));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(limiter);
app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);
app.use('/api/login', loginRoutes);
app.use('/api/users', userRoutes);
app.use('/api/signup',profileRoutes);
app.use('/api/time-tracking',timeTrackingRoutes);

export default app;
