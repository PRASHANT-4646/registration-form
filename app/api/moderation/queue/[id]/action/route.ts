import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connectToDatabase } from "@/lib/mongodb";
import { ModerationQueue } from "@/models/moderationQueue";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);

  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { action } = await req.json();
  const validActions = ["approve", "reject", "escalate"];

  if (!validActions.includes(action)) {
    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }

  await connectToDatabase();

  await ModerationQueue.findByIdAndUpdate(params.id, { status: action });

  return NextResponse.json({ message: `Content ${action}d successfully.` });
}
