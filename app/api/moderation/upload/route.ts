import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { ModerationQueue } from "@/models/moderationQueue";
import { v4 as uuidv4 } from "uuid";
import { writeFile } from "fs/promises";
import path from "path";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File;
  const contentType = formData.get("contentType") as string;

  if (!file || !contentType) {
    return NextResponse.json({ error: "Missing file or contentType" }, { status: 400 });
  }

  const fileExtension = file.name.split('.').pop();
  const filename = `${uuidv4()}.${fileExtension}`;

  const uploadPath = path.join(process.cwd(), "public", "uploads", filename);

  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(uploadPath, buffer);

  await connectToDatabase();

  const newQueueItem = new ModerationQueue({
    submitterId: "anonymous", // Replace with actual userId if available
    contentType: contentType,
    contentData: `/uploads/${filename}`,
    status: "pending",
  });

  await newQueueItem.save();

  return NextResponse.json({ message: "File uploaded and moderation queued." });
}
