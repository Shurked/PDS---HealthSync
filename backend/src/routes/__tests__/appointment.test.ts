import request from 'supertest';
import app from '../../app';
import prisma from '../../prisma';
import { describe, expect, it, beforeEach, jest } from '@jest/globals';

// Mock the Prisma client
jest.mock('../../prisma', () => ({
  __esModule: true,
  default: {
    appointment: {
      findFirst: jest.fn(),
      create: jest.fn(),
    },
  },
}));

describe('Appointment API & Logic Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should not allow scheduling an appointment in the past', async () => {
    const pastDate = new Date(Date.now() - 100000).toISOString();
    
    const response = await request(app)
      .post('/api/appointments')
      .send({
        date: pastDate,
        patientId: 1,
        doctorId: 1
      });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Cannot schedule appointment in the past');
  });

  it('should not allow double booking a doctor for the same time', async () => {
    const futureDate = new Date(Date.now() + 100000).toISOString();
    
    // Mock that an appointment already exists
    (prisma.appointment.findFirst as jest.Mock).mockResolvedValueOnce({
      id: 1,
      date: new Date(futureDate),
      doctorId: 1,
      patientId: 2,
      status: 'SCHEDULED'
    });

    const response = await request(app)
      .post('/api/appointments')
      .send({
        date: futureDate,
        patientId: 1,
        doctorId: 1
      });

    expect(response.status).toBe(409);
    expect(response.body.error).toBe('Doctor is already booked at this time');
    expect(prisma.appointment.findFirst).toHaveBeenCalled();
  });

  it('should successfully book an appointment if time is available', async () => {
    const futureDate = new Date(Date.now() + 100000).toISOString();
    
    // Mock that NO appointment exists (null)
    (prisma.appointment.findFirst as jest.Mock).mockResolvedValueOnce(null);
    
    // Mock the creation
    (prisma.appointment.create as jest.Mock).mockResolvedValueOnce({
      id: 2,
      date: new Date(futureDate),
      doctorId: 1,
      patientId: 1,
      status: 'SCHEDULED'
    });

    const response = await request(app)
      .post('/api/appointments')
      .send({
        date: futureDate,
        patientId: 1,
        doctorId: 1
      });

    expect(response.status).toBe(201);
    expect(response.body.id).toBe(2);
    expect(prisma.appointment.create).toHaveBeenCalled();
  });
});
