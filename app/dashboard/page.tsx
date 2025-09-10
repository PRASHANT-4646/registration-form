"use client";

import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { signOut } from "next-auth/react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function DashboardPage() {
  const { data, error } = useSWR("/api/user", fetcher);

  if (error) return <div>Error loading user data.</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Welcome, {data.name}</h1>
      <p>Email: {data.email}</p>
      <p>Role: {data.role}</p>
      <Button onClick={() => signOut()}>Logout</Button>
    </div>
  );
}
