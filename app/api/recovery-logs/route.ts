import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";

const recoveryLogSchema = z.object({
  date: z.string().datetime().optional(),
  mood: z.number().min(1).max(10),
  cravingLevel: z.number().min(1).max(10).optional(),
  notes: z.string().max(5000).optional(),
  triggers: z.string().optional(), // JSON string array
  copingSkills: z.string().optional(), // JSON string array
});

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get("limit") || "30");

    const logs = await db.recoveryLog.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        date: "desc",
      },
      take: limit,
    });

    return NextResponse.json(logs);
  } catch (error) {
    console.error("Error fetching recovery logs:", error);
    return NextResponse.json(
      { error: "Failed to fetch recovery logs" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { date, mood, cravingLevel, notes, triggers, copingSkills } =
      recoveryLogSchema.parse(body);

    const log = await db.recoveryLog.create({
      data: {
        date: date ? new Date(date) : new Date(),
        mood,
        cravingLevel,
        notes,
        triggers,
        copingSkills,
        userId: session.user.id,
      },
    });

    return NextResponse.json(log, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.errors },
        { status: 400 }
      );
    }

    console.error("Error creating recovery log:", error);
    return NextResponse.json(
      { error: "Failed to create recovery log" },
      { status: 500 }
    );
  }
}
