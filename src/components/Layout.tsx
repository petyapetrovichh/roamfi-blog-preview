import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Header and footer imitate roamfi.net. In production DELETE this file and use the site's real layout. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full flex flex-col bg-white">
      <header className="bg-ink text-white sticky top-0 z-30">
        <div className="mx-auto max-w-[1280px] h-[56px] px-4 flex items-center justify-between">
          <div className="flex items-center gap-9">
            <a href="https://www.roamfi.net/" className="flex items-center gap-2 font-extrabold text-[20px] tracking-tight">
              <span className="inline-grid place-items-center w-7 h-7 rounded-lg bg-brand text-ink text-[14px]">R</span> ROAMFI
            </a>
            <nav className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-white/55">
              <a href="https://www.roamfi.net/destinations" className="hover:text-white">Destinations</a>
              <a href="https://www.roamfi.net/revenue-sharing" className="hover:text-white">Revenue Sharing</a>
              <a href="https://www.roamfi.net/faq" className="hover:text-white">FAQ</a>
              <a href="https://www.roamfi.net/support" className="hover:text-white">Support</a>
              <Link to="/blog" className="text-white">Blog</Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://www.roamfi.net/" className="hidden sm:block rounded-full border border-white/60 px-5 py-2 text-[14px] font-semibold">Login</a>
            <a href="https://www.roamfi.net/download" className="rounded-full bg-brand text-ink font-bold text-[14px] px-5 py-2">Get the App</a>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="mt-24 bg-ink text-white/70">
        <div className="mx-auto max-w-[1280px] px-4 py-10 grid gap-8 md:grid-cols-4 text-[14px]">
          <div><div className="font-extrabold text-white mb-3">ROAMFI</div>One eSIM for your whole life.</div>
          <div><div className="text-white font-semibold mb-3">Product</div><div className="grid gap-2"><a href="https://www.roamfi.net/destinations">Destinations</a><a href="https://www.roamfi.net/revenue-sharing">Revenue Sharing</a><a href="https://www.roamfi.net/setup">Setup</a></div></div>
          <div><div className="text-white font-semibold mb-3">Resources</div><div className="grid gap-2"><Link to="/blog">Blog</Link><a href="https://www.roamfi.net/faq">FAQ</a><a href="https://www.roamfi.net/support">Support</a></div></div>
          <div><div className="text-white font-semibold mb-3">Legal</div><div className="grid gap-2"><a href="https://www.roamfi.net/terms">Terms</a><a href="https://www.roamfi.net/policy">Privacy</a><a href="https://www.roamfi.net/refund-policy">Refunds</a></div></div>
        </div>
      </footer>
    </div>
  );
}
