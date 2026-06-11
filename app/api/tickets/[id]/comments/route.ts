import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { auth } from "../../../../../auth"; // Goes up 3 levels to find auth.ts

const prisma = new PrismaClient();

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  // 1. Security Check
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. Get the ticket ID from the URL
  const { id } = await context.params;

  // 3. Find the user's database ID
  const dbUser = await prisma.user.findUnique({
    where: { email: session.user.email as string },
  });

  if (!dbUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  // 4. Get the comment text from the request
  const body = await request.json();
  const { content } = body;

  // 5. Save the comment to the database!
  const newComment = await prisma.comment.create({
    data: {
      content: content,
      ticketId: id,
      authorId: dbUser.id,
    },
    include: {
      author: true, // So we can show who wrote it
    }
  });

  return NextResponse.json({ message: "Comment added!", comment: newComment }, { status: 201 });
}