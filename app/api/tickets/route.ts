import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { auth } from "../../../auth"; // This finds our bouncer file!

const prisma = new PrismaClient();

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


// POST means "Someone is sending us new data to save!"
export async function POST(request: Request) {
  // 1. Security Check: Are they logged in?
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "You must be logged in!" }, { status: 401 });
  }

  // 2. Find the user's official ID in the database
  const dbUser = await prisma.user.findUnique({
    where: { email: session.user.email as string },
  });
  
  if (!dbUser) {
    return NextResponse.json({ error: "User not found in database." }, { status: 404 });
  }

  // 3. Grab the data the user typed into the form
  const body = await request.json();
  const { title, description, priority } = body;

  // 4. Save the new ticket to Supabase!
  const newTicket = await prisma.ticket.create({
    data: {
      title: title,
      description: description,
      priority: priority || "Medium", // Default to Medium if they didn't pick one
      status: "Open", // Every new ticket starts as Open
      slaDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from right now
      clientId: dbUser.id, // Assign it to the person who is logged in
    },
  });

  // 5. Send a success message back to the browser
  return NextResponse.json({ message: "Ticket created successfully!", ticket: newTicket }, { status: 201 });
}