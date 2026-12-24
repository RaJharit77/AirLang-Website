import { Suspense, type ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SitePage({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <Suspense fallback={<footer className="border-t border-border/70 bg-card" />}>
        <SiteFooter />
      </Suspense>
    </>
  );
}
