import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()

export async function GET() {
  // 1. Clean the slate!
  await prisma.attachment.deleteMany()
  await prisma.comment.deleteMany()
  await prisma.ticket.deleteMany()
  await prisma.asset.deleteMany()
  await prisma.user.deleteMany()

  // 2. Scramble the password
  const scrambledPassword = await bcrypt.hash('password123', 10)

  // 3. Create the Admin User
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@helpdesk.com',
      passwordHash: scrambledPassword,
      name: 'Admin User',
      role: 'ADMIN',
      department: 'IT Department'
    }
  })

  // 4. Create Fake IT Assets!
  await prisma.asset.createMany({
    data: [
      {
        name: 'MacBook Pro M2',
        type: 'Hardware',
        serialNumber: 'SN-99887766',
        status: 'Assigned',
        purchaseDate: new Date('2025-01-15'),
        assignedToUserId: adminUser.id, // Assign it to our Admin!
      },
      {
        name: 'Microsoft Office 365 License',
        type: 'Software',
        serialNumber: 'LIC-11223344',
        status: 'Available',
        purchaseDate: new Date('2025-03-01'),
      },
      {
        name: 'Dell UltraSharp Monitor',
        type: 'Hardware',
        serialNumber: 'SN-55443322',
        status: 'Broken',
        purchaseDate: new Date('2024-11-10'),
      }
    ]
  })

  // 5. Create a Fake Ticket (just so the dashboard isn't empty)
  await prisma.ticket.create({
    data: {
      title: 'Need Microsoft Office installed',
      description: 'I got a new PC and need Word and Excel please.',
      priority: 'Low',
      status: 'Open',
      slaDeadline: new Date('2026-06-20'), 
      clientId: adminUser.id,
    }
  })

  return NextResponse.json({ message: '🎉 Database seeded with Admin, Assets, and a Ticket!' })
}