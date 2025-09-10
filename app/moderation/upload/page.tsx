"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("contentType", "image");

    await fetch("/api/moderation/upload", {
      method: "POST",
      body: formData,
    });

    setUploading(false);
    alert("File uploaded and queued for moderation!");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <Input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
      <Button type="submit" disabled={uploading}>
        {uploading ? "Uploading..." : "Upload and Submit for Moderation"}
      </Button>
    </form>
  );
}
