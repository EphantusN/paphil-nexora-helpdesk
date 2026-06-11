import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { auth } from "../../../../auth";

const prisma = new PrismaClient();

// GET: Fetch a single ticket and its comments
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  const ticket = await prisma.ticket.findUnique({
    where: { id },
    include: { 
      client: true,
      comments: {
        include: { author: true },
        orderBy: { createdAt: "asc" }
      }
    },
  });

  if (!ticket) {
    return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  return NextResponse.json({ ticket, comments: ticket.comments });
}

// POST: Resolve the ticket
export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  const updatedTicket = await prisma.ticket.update({
    where: { id: id },
    data: { status: "Resolved" },
  });

  return NextResponse.json({ message: "Ticket resolved!", ticket: updatedTicket });
}