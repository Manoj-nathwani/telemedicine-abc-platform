import type { DbSeedFn } from 'wasp/server'
import { PrismaClient } from '@prisma/client'
import { now } from './utils/dateTime'
import { hashPassword } from 'wasp/auth/password'
import { SYSTEM_USERS, ADMIN, DEFAULT_CONFIG, EXAMPLE_CLINICIANS, STATIC_CONSULTATION_REQUESTS } from './constants'
import { generateFakeConsultationRequest } from './utils/fixtures'

export const seedConfig: DbSeedFn = async (_extendedPrisma) => {
  // Use raw PrismaClient to bypass audit enforcement during seeding
  const prisma = new PrismaClient()

  try {
    await seedDefaultConfig(prisma)
    await seedSystemUsers(prisma)
    await seedDefaultUsers(prisma)
    
    // Only seed example data in local dev, not production
    if (process.env.NODE_ENV !== 'production') {
      await seedExampleClinicians(prisma)
      await seedStaticConsultationRequests(prisma)
    }

    // Final sequence reset after all seeded users are created
    await prisma.$executeRaw`
      SELECT setval(pg_get_serial_sequence('"User"', 'id'), (SELECT COALESCE(MAX(id), 0) FROM "User"))
    `
  } finally {
    await prisma.$disconnect()
  }
}

async function seedDefaultConfig(prisma: any) {
  await prisma.config.create({ data: DEFAULT_CONFIG })
  console.log('✅ Created default Config')
}

async function seedSystemUsers(prisma: any) {
  // NOTE: Seeds use raw PrismaClient, bypassing audit enforcement
  for (const user of SYSTEM_USERS) {
    await prisma.user.create({ data: user })
    console.log(`✅ Created ${user.name} user`)
  }
}

async function seedDefaultUsers(prisma: any) {
  const adminEmail = process.env.ADMIN_EMAIL
  if (!adminEmail) {
    throw new Error('ADMIN_EMAIL environment variable is required')
  }

  const hashedPassword = await hashPassword(adminEmail)

  await prisma.user.create({
    data: {
      ...ADMIN,
      auth: {
        create: {
          identities: {
            create: {
              providerName: 'email',
              providerUserId: adminEmail.toLowerCase(),
              providerData: JSON.stringify({
                hashedPassword,
                isEmailVerified: true,
                emailVerificationSentAt: now(),
                passwordResetSentAt: null,
              }),
            },
          },
        },
      },
    },
  })
  console.log('✅ Created admin from ADMIN_EMAIL')
}

async function seedExampleClinicians(prisma: any) {
  const defaultPassword = 'password123'
  
  for (const clinician of EXAMPLE_CLINICIANS) {
    const email = clinician.name.toLowerCase().replace(/^dr\.?\s+/, '').replace(/\s+/g, '.') + '@example.com'
    const hashedPassword = await hashPassword(defaultPassword)

    await prisma.user.create({
      data: {
        ...clinician,
        auth: {
          create: {
            identities: {
              create: {
                providerName: 'email',
                providerUserId: email,
                providerData: JSON.stringify({
                  hashedPassword,
                  isEmailVerified: true,
                  emailVerificationSentAt: now(),
                  passwordResetSentAt: null,
                }),
              },
            },
          },
        },
      },
    })
    console.log(`✅ Created example clinician ${clinician.name} (${email})`)
  }
}

async function seedStaticConsultationRequests(prisma: any) {
  const requests = [...STATIC_CONSULTATION_REQUESTS]

  // Add 2 fake consultation requests
  for (let i = 0; i < 2; i++) {
    const fakeRequest = generateFakeConsultationRequest()
    requests.push({
      phoneNumber: fakeRequest.phoneNumber,
      description: fakeRequest.content
    })
  }

  for (const request of requests) {
    // 1. Create incoming SMS message first (matching the API handler flow)
    await prisma.smsMessage.create({
      data: {
        phoneNumber: request.phoneNumber,
        body: request.description,
        direction: 'incoming',
        createdAt: now()
      }
    })

    // 2. Create consultation request
    await prisma.consultationRequest.create({
      data: {
        phoneNumber: request.phoneNumber,
        description: request.description,
        status: 'pending'
      }
    })
    console.log(`✅ Created SMS message and consultation request for ${request.phoneNumber}`)
  }
}