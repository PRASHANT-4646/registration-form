import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { ModerationQueue } from "@/models/moderationQueue";

export async function GET() {
  const stream = new ReadableStream({
    async start(controller) {
      await connectToDatabase();

      const changeStream = ModerationQueue.watch();

      changeStream.on("change", (change) => {
        controller.enqueue(
          new TextEncoder().encode(`data: ${JSON.stringify(change.fullDocument)}\n\n`)
        );
      });

      // Keep connection open
    },
  });

  return new NextResponse(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
