import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Iniciando poblado de la base de datos (Seed)...');

  // Clear existing data (optional, but good for clean runs)
  await prisma.appointment.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.user.deleteMany();

  // 1. Create Doctors
  const doctors = await Promise.all([
    prisma.doctor.create({
      data: {
        name: 'Dr. Carlos Mendoza',
        specialty: 'Cardiología',
      },
    }),
    prisma.doctor.create({
      data: {
        name: 'Dra. Ana Silva',
        specialty: 'Pediatría',
      },
    }),
    prisma.doctor.create({
      data: {
        name: 'Dr. Roberto Gómez',
        specialty: 'Neurología',
      },
    }),
    prisma.doctor.create({
      data: {
        name: 'Dra. Elena Vargas',
        specialty: 'Oftalmología',
      },
    }),
    prisma.doctor.create({
      data: {
        name: 'Dr. Luis Hernández',
        specialty: 'Traumatología',
      },
    }),
    prisma.doctor.create({
      data: {
        name: 'Dra. Sofía Castro',
        specialty: 'Medicina General',
      },
    }),
  ]);

  console.log(`✅ ${doctors.length} médicos creados.`);

  // 2. Create a Test User (Patient)
  const hashedPassword = await bcrypt.hash('password123', 10);
  const patient = await prisma.user.create({
    data: {
      name: 'Paciente de Prueba',
      email: 'paciente@test.com',
      password: hashedPassword,
      role: 'PATIENT',
    },
  });

  console.log(`✅ Usuario de prueba creado (Email: paciente@test.com / Password: password123)`);

  // 3. Create some sample appointments
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(9, 0, 0, 0);

  await prisma.appointment.create({
    data: {
      date: tomorrow,
      status: 'SCHEDULED',
      patientId: patient.id,
      doctorId: doctors[0].id,
    },
  });

  console.log(`✅ Citas de prueba creadas.`);
  console.log('🎉 Seed completado exitosamente.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
