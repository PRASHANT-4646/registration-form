"use client";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ModerationItem } from "@/types/moderation";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ModerationQueuePage() {
  const { data, error, mutate } = useSWR<ModerationItem[]>("/api/moderation/queue", fetcher);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  if (error) return <div>Error loading queue</div>;
  if (!data) return <div>Loading...</div>;

  const handleAction = async (id: string, action: string) => {
    setLoadingId(id);
    await fetch(`/api/moderation/queue/${id}/action`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action })
    });

    mutate(); // Refresh queue data
    setLoadingId(null);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Moderation Queue</h1>

      {data.map((item) => (
        <div key={item._id} className="border rounded p-4 mb-4">
          <p><strong>Type:</strong> {item.contentType}</p>
          <p><strong>Data:</strong> {item.contentData}</p>
          <p><strong>Status:</strong> {item.status}</p>

          <div className="mt-2 space-x-2">
            <Button disabled={loadingId === item._id} onClick={() => handleAction(item._id, "approve")}>Approve</Button>
            <Button disabled={loadingId === item._id} onClick={() => handleAction(item._id, "reject")}>Reject</Button>
            <Button disabled={loadingId === item._id} onClick={() => handleAction(item._id, "escalate")}>Escalate</Button>
          </div>
        </div>
      ))}
    </div>
  );
}
