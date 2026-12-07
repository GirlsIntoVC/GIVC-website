"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, UserRound } from "lucide-react";
import { useMockSession } from "@/lib/portal/session";

const nav = [
  { to: "/", label: "Home" },
  { to: "/resources", label: "Resources" },
  { to: "/programs", label: "Programs" },
  { to: "/events", label: "Events" },
  { to: "/team", label: "Team" },
  { to: "/campus-chapters", label: "Chapters" },
];

// The member portal is a prototype (mock sign-in). It shows when running locally, and on a
// deployed site only if NEXT_PUBLIC_SHOW_PORTAL=true.
const showPortal = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PORTAL === "true";

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/");
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const session = useMockSession();

  const portalLabel = session ? session.name.split(" ")[0] : "Member login";

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" aria-label="Girls Into VC home" className="flex items-center">
          <Image src="/assets/girls-into-vc-logo.png" alt="Girls Into VC" width={600} height={150} className="h-8 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {nav.map((n) => (
            <Link
              key={n.to}
              href={n.to}
              className={`text-sm font-medium transition-colors hover:text-berry ${isActive(pathname, n.to) ? "text-berry" : "text-navy"}`}
            >
              {n.label}
            </Link>
          ))}
          {showPortal && (
          <Link
            href={session ? "/portal" : "/portal/login"}
            className={`inline-flex items-center gap-1.5 rounded-full border border-hot/40 px-4 py-2 text-sm font-semibold text-berry transition hover:bg-soft ${pathname.startsWith("/portal") ? "bg-soft" : ""}`}
          >
            <UserRound className="h-4 w-4" />
            {portalLabel}
          </Link>
          )}
          <Link
            href="/donate"
            className="rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-berry"
          >
            Donate
          </Link>
        </nav>
        <button className="md:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <X className="h-6 w-6 text-navy" /> : <Menu className="h-6 w-6 text-navy" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-hot/10 bg-cream px-5 py-4 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-3">
            {nav.map((n) => (
              <li key={n.to}>
                <Link href={n.to} className="block py-2 text-navy hover:text-berry" onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              </li>
            ))}
            {showPortal && (
              <li>
                <Link href={session ? "/portal" : "/portal/login"} className="block py-2 font-semibold text-berry" onClick={() => setOpen(false)}>
                  {portalLabel}
                </Link>
              </li>
            )}
            <li>
              <Link href="/donate" onClick={() => setOpen(false)} className="mt-2 inline-block rounded-full bg-navy px-5 py-2 font-semibold text-white">
                Donate
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
