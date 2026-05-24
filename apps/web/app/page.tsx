"use client";
import { useUser } from "~/hooks/auth";

export default function Home() {
  const { user } = useUser();

  return (
    <main className="min-h-screen min-w-screen flex justify-center items-center">
      <div>
        <h1 className="text-3xl">Form - TRPC</h1>
        <h2>Server Status: Okay</h2>
        <p>{JSON.stringify(user)}</p>
      </div>
    </main>
  );
}
