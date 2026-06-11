import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { auth } from "../../../../auth";

const prisma = new PrismaClient();

// PATCH means "Update an existing piece of data"
export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> } // Next.js 15 requires params to be a Promise!
) {
  // 1. Security Check
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. Get the ticket ID from the URL
  const { id } = await context.params;

  // 3. Update the ticket in the database
  const updatedTicket = await prisma.ticket.update({
    where: { id: id },
    data: { status: "Resolved" }, // We are hardcoding it to "Resolved" for simplicity!
  });

  return NextResponse.json({ message: "Ticket resolved!", ticket: updatedTicket });
}