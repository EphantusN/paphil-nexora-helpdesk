import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { auth } from "../../../auth";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "You must be logged in!" }, { status: 401 });
  }

  const dbUser = await prisma.user.findUnique({
    where: { email: session.user.email as string },
  });
  
  if (!dbUser) {
    return NextResponse.json({ error: "User not found in database." }, { status: 404 });
  }

  const body = await request.json();
  const { title, description, priority } = body;

  const newTicket = await prisma.ticket.create({
    data: {
      title: title,
      description: description,
      priority: priority || "Medium",
      status: "Open",
      slaDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      clientId: dbUser.id,
    },
  });

  return NextResponse.json({ message: "Ticket created successfully!", ticket: newTicket }, { status: 201 });
}