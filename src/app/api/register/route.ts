import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const { email, password, name } = await req.json();
  const hashedPassword = bcrypt.hashSync(password, 10);
  try {
    await prisma.user.create({
      data: { email, password: hashedPassword, name },
    });
    return NextResponse.json({ message: "User created" });
  } catch (error) {
    return NextResponse.json({ message: "Error" }, { status: 400 });
  }
}