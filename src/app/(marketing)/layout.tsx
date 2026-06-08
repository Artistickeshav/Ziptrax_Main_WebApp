import type { ReactNode } from "react";
import NavBar from "@/components/NavBar";
import { SiteFooter } from "@/components/SiteFooter";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative overflow-hidden">
      <div className="site-orb site-orb-left" />
      <div className="site-orb site-orb-right" />

      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col px-5 pb-16 pt-5 sm:px-8 lg:px-12">
        <NavBar />
        {children}
        <SiteFooter />
      </div>
    </main>
  );
}
