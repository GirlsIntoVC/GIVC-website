import Link from "next/link";
import { contact, tagline } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-24 bg-hot text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <div className="font-display text-2xl">Girls Into VC</div>
          <p className="mt-3 max-w-xs text-sm text-white/85">{tagline}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-white/90">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/programs" className="hover:underline">Programs</Link></li>
            <li><Link href="/events" className="hover:underline">Events</Link></li>
            <li><Link href="/campus-chapters" className="hover:underline">Campus Chapters</Link></li>
            <li><Link href="/resources" className="hover:underline">Resources</Link></li>
            <li><Link href="/donate" className="hover:underline">Donate</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-white/90">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a></li>
            <li>{contact.location}</li>
            <li><Link href="/portal" className="hover:underline">Member portal</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20 py-5 text-center text-xs text-white/80">
        © 2026 Girls Into VC Inc. All rights reserved.
      </div>
    </footer>
  );
}
