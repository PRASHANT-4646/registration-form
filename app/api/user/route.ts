import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]/route";
import { NextResponse } from "next/server";
import { ExtendedUser } from "@/types/user";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = session.user as ExtendedUser;

  return NextResponse.json({
    name: user.name,
    email: user.email,
    role: user.role || "submitter"
  });
}
