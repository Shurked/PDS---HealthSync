import request from 'supertest';
import app from '../../app';
import prisma from '../../prisma';
import bcrypt from 'bcrypt';
import { describe, expect, it, beforeEach, jest } from '@jest/globals';

jest.mock('../../prisma', () => ({
  __esModule: true,
  default: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  },
}));

jest.mock('bcrypt', () => ({
  hash: jest.fn().mockResolvedValue('hashed_password'),
  compare: jest.fn(),
}));

describe('Authentication API & Logic Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Registration Flow', () => {
    it('AUTH-01: should register a new patient successfully', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValueOnce(null);
      (prisma.user.create as jest.Mock).mockResolvedValueOnce({
        id: 1,
        name: 'Test Patient',
        email: 'test@example.com',
        role: 'PATIENT'
      });

      const response = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test Patient',
          email: 'test@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(201);
      expect(response.body.email).toBe('test@example.com');
      expect(prisma.user.findUnique).toHaveBeenCalledWith({ where: { email: 'test@example.com' } });
      expect(prisma.user.create).toHaveBeenCalled();
    });

    it('AUTH-02: should reject registration if email is already in use', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValueOnce({ id: 1, email: 'test@example.com' });

      const response = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Test Patient',
          email: 'test@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Email already registered');
    });

    it('AUTH-03: should reject registration with empty fields', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'test@example.com',
          // missing name and password
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Name, email and password are required');
    });

    it('AUTH-07: should verify that passwords are encrypted using bcrypt', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValueOnce(null);
      (prisma.user.create as jest.Mock).mockResolvedValueOnce({ id: 1 });

      await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Jane',
          email: 'jane@example.com',
          password: 'secret_password'
        });

      expect(bcrypt.hash).toHaveBeenCalledWith('secret_password', 10);
    });
  });

  describe('Login Flow', () => {
    it('AUTH-04: should login successfully with correct credentials', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValueOnce({
        id: 1,
        name: 'Test Patient',
        email: 'test@example.com',
        password: 'hashed_password',
        role: 'PATIENT'
      });
      (bcrypt.compare as jest.Mock).mockResolvedValueOnce(true);

      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(200);
      expect(response.body.email).toBe('test@example.com');
      expect(bcrypt.compare).toHaveBeenCalledWith('password123', 'hashed_password');
    });

    it('AUTH-05: should reject login with incorrect password', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValueOnce({
        id: 1,
        email: 'test@example.com',
        password: 'hashed_password'
      });
      (bcrypt.compare as jest.Mock).mockResolvedValueOnce(false); // wrong password

      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'wrong_password'
        });

      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Invalid credentials');
    });

    it('AUTH-06: should reject login for non-existent user', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValueOnce(null);

      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'notfound@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Invalid credentials');
    });
  });
});
