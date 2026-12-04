import { Suspense } from "react";
import type { Metadata } from "next";
import AccountClient from "@/components/account/AccountClient";

export const metadata: Metadata = {
  title: "My Account | Ascend Biologic",
  description: "Manage your Ascend Biologic account.",
};

interface AccountPageProps {
  params: Promise<{ section?: string[] }>;
}

export default async function AccountPage({ params }: AccountPageProps) {
  const { section = [] } = await params;
  return (
    <Suspense
      fallback={
        <main className="text-primary min-h-screen bg-white p-10">
          Loading your account...
        </main>
      }
    >
      <AccountClient section={section[0] || "dashboard"} />
    </Suspense>
  );
}
