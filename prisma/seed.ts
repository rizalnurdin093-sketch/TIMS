import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined')
}

const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('🌱 Memulai seeding database...')

  const { hashPassword } = await import('../lib/auth')

  console.log('📝 Membuat admin demo...')
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@timah.demo' },
    update: {},
    create: {
      email: 'admin@timah.demo',
      password: await hashPassword('admin123'),
      name: 'Admin HC Demo',
    },
  })
  console.log(`✅ Admin: ${admin.email}`)

  console.log('📝 Membuat divisi dummy...')
  const divisions = await Promise.all([
    prisma.division.upsert({
      where: { name: 'Divisi Operasional' },
      update: {},
      create: { name: 'Divisi Operasional', isActive: true },
    }),
    prisma.division.upsert({
      where: { name: 'Divisi Keuangan' },
      update: {},
      create: { name: 'Divisi Keuangan', isActive: true },
    }),
    prisma.division.upsert({
      where: { name: 'Divisi IT' },
      update: {},
      create: { name: 'Divisi IT', isActive: true },
    }),
    prisma.division.upsert({
      where: { name: 'Divisi HRD' },
      update: {},
      create: { name: 'Divisi HRD', isActive: true },
    }),
    prisma.division.upsert({
      where: { name: 'Divisi Produksi' },
      update: {},
      create: { name: 'Divisi Produksi', isActive: true },
    }),
  ])
  console.log(`✅ ${divisions.length} divisi dibuat`)

  console.log('📝 Membuat tautan undangan dummy...')
  const { generateToken } = await import('../lib/utils')
  const invitationLink = await prisma.invitationLink.create({
    data: {
      token: generateToken(),
      type: 'BOTH',
      isActive: true,
      maxUses: 100,
    },
  })
  console.log(`✅ Token undangan: ${invitationLink.token}`)

  console.log('📝 Membuat contoh pengajuan...')
  const { generateReferenceNumber } = await import('../lib/utils')
  
  const application1 = await prisma.application.create({
    data: {
      referenceNumber: generateReferenceNumber(),
      type: 'MAGANG',
      studentName: 'Budi Santoso',
      nim: '2021001',
      institution: 'Universitas Indonesia',
      studyProgram: 'Teknik Informatika',
      startDate: new Date('2026-09-01'),
      endDate: new Date('2026-12-01'),
      contactNumber: '08123456789',
      email: 'budi.santoso@example.com',
      status: 'PENGAJUAN_BARU',
      invitationLinkId: invitationLink.id,
    },
  })

  const application2 = await prisma.application.create({
    data: {
      referenceNumber: generateReferenceNumber(),
      type: 'PENELITIAN',
      studentName: 'Siti Nurhaliza',
      nim: '2021002',
      institution: 'Institut Teknologi Bandung',
      studyProgram: 'Teknik Pertambangan',
      researchTitle: 'Analisis Efisiensi Proses Ekstraksi Timah',
      startDate: new Date('2026-08-15'),
      endDate: new Date('2026-10-15'),
      contactNumber: '08198765432',
      email: 'siti.nurhaliza@example.com',
      status: 'MENUNGGU_PERSETUJUAN_DIVISI',
      divisionId: divisions[0].id,
      invitationLinkId: invitationLink.id,
    },
  })

  const application3 = await prisma.application.create({
    data: {
      referenceNumber: generateReferenceNumber(),
      type: 'MAGANG',
      studentName: 'Ahmad Rizki',
      nim: '2020003',
      institution: 'Universitas Gadjah Mada',
      studyProgram: 'Sistem Informasi',
      startDate: new Date('2026-07-01'),
      endDate: new Date('2026-09-30'),
      contactNumber: '08567891234',
      email: 'ahmad.rizki@example.com',
      status: 'SEDANG_MAGANG',
      divisionId: divisions[2].id,
      invitationLinkId: invitationLink.id,
    },
  })

  void application1
  console.log(`✅ ${3} contoh pengajuan dibuat`)

  console.log('📝 Membuat riwayat status...')
  await prisma.statusHistory.createMany({
    data: [
      {
        applicationId: application2.id,
        previousStatus: 'PENGAJUAN_BARU',
        newStatus: 'MENUNGGU_PERSETUJUAN_DIVISI',
        notes: 'Diteruskan ke Divisi Operasional',
        changedBy: 'Admin HC Demo',
      },
      {
        applicationId: application3.id,
        previousStatus: 'PENGAJUAN_BARU',
        newStatus: 'DISETUJUI',
        notes: 'Disetujui oleh Divisi IT',
        changedBy: 'Admin HC Demo',
      },
      {
        applicationId: application3.id,
        previousStatus: 'DISETUJUI',
        newStatus: 'SEDANG_MAGANG',
        notes: 'Mahasiswa sudah memulai magang',
        changedBy: 'Admin HC Demo',
      },
    ],
  })
  console.log('✅ Riwayat status dibuat')

  console.log('✅ Seeding selesai!')
  console.log('\n📌 Informasi Login:')
  console.log('   Email: admin@timah.demo')
  console.log('   Password: admin123')
  console.log(`\n📌 Token Undangan: ${invitationLink.token}`)
}

main()
  .catch((e) => {
    console.error('❌ Error seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
