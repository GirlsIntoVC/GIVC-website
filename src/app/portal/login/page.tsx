import type { Metadata } from "next";
import { LoginCard } from "@/components/portal/LoginCard";

export const metadata: Metadata = { title: "Member login | Girls Into VC", robots: { index: false } };

export default function LoginPage() {
  return (
    <section className="bg-soft py-20">
      <div className="mx-auto max-w-md px-6">
        <LoginCard />
      </div>
    </section>
  );
}
