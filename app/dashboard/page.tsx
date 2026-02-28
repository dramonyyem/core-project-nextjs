"use client";

import Layout from "@/components/Layout";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { userEmail } = useAuth();
  const pathname = usePathname();


  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p>Welcome to your dashboard!</p>
    </Layout>
  );
}
