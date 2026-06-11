import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { auth } from "../../../auth";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  // 1. Security Check
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // 2. Grab the data from the form
  const body = await request.json();
  const { name, type, serialNumber, status } = body;

  // 3. Save the new asset to Supabase!
  const newAsset = await prisma.asset.create({
    data: {
      name: name,
      type: type,
      serialNumber: serialNumber,
      status: status || "Available",
      purchaseDate: new Date(), // Defaults to today
    },
  });

  return NextResponse.json({ message: "Asset created!", asset: newAsset }, { status: 201 });
}