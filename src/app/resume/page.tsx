import { Suspense } from "react";
import type { Metadata } from "next";
import { ResumeSheet } from "@/components/ResumeSheet";

export const metadata: Metadata = {
  title: "Resume (PDF) | Akachai Habantan (Max)",
  description:
    "Executive 1-Page Resume of Akachai Habantan (เอกชัย หาบ้านแท่น) — B2B Sales, Modern Trade, Operations, Data Analytics & IT.",
};

export default function ResumePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm font-medium text-slate-500">
          Loading Executive Resume...
        </div>
      }
    >
      <ResumeSheet />
    </Suspense>
  );
}
