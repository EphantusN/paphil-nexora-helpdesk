import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, password } = body;

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  }

  // Check if user already exists (Remember your @unique rule in Prisma?)
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return NextResponse.json({ error: "Email already registered" }, { status: 400 });
  }

  // Scramble the password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create the user
  const user = await prisma.user.create({
    data: {
      name: name || "New User",
      email,
      passwordHash: hashedPassword,
      role: "CLIENT", // Everyone who signs up starts as a Client
    },
  });

  return NextResponse.json({ message: "User created successfully!", userId: user.id }, { status: 201 });
}