import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

import doctorRoutes from './routes/doctor.routes';
import appointmentRoutes from './routes/appointment.routes';
import authRoutes from './routes/auth.routes';

// Basic health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', message: 'HealthSync API is running' });
});

app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/auth', authRoutes);

export default app;
