import { Router, Request, Response } from 'express';
import prisma from '../prisma';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const doctors = await prisma.doctor.findMany();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching doctors' });
  }
});

router.post('/', async (req: Request, res: Response) => {
  const { name, specialty } = req.body;
  if (!name || !specialty) {
    res.status(400).json({ error: 'Name and specialty are required' });
    return;
  }
  
  try {
    const doctor = await prisma.doctor.create({
      data: { name, specialty }
    });
    res.status(201).json(doctor);
  } catch (error) {
    res.status(500).json({ error: 'Error creating doctor' });
  }
});

export default router;
