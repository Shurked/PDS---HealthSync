import { Router, Request, Response } from 'express';
import prisma from '../prisma';

const router = Router();

// Schedule an appointment
router.post('/', async (req: Request, res: Response) => {
  const { date, patientId, doctorId } = req.body;
  
  if (!date || !patientId || !doctorId) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  const appointmentDate = new Date(date);
  
  // Basic Unit Testing logic target: Check if date is in the past
  if (appointmentDate.getTime() < Date.now()) {
    res.status(400).json({ error: 'Cannot schedule appointment in the past' });
    return;
  }

  try {
    // Basic Unit Testing logic target: Check if doctor is already booked for this exact time
    const existing = await prisma.appointment.findFirst({
      where: {
        doctorId: doctorId,
        date: appointmentDate,
        status: 'SCHEDULED'
      }
    });

    if (existing) {
      res.status(409).json({ error: 'Doctor is already booked at this time' });
      return;
    }

    const appointment = await prisma.appointment.create({
      data: {
        date: appointmentDate,
        patientId,
        doctorId
      }
    });
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ error: 'Error scheduling appointment' });
  }
});

// Get appointments by doctor
router.get('/doctor/:doctorId', async (req: Request, res: Response) => {
  const { doctorId } = req.params;
  try {
    const appointments = await prisma.appointment.findMany({
      where: { doctorId: parseInt(doctorId as string) },
      include: { patient: true }
    });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching appointments' });
  }
});

export default router;
