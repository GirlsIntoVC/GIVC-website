"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import {
  ArrowRightLeft,
  BookOpen,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Crown,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  LogOut,
  Users,
} from "lucide-react";
import { signInAs, signOut, useMockSession } from "@/lib/portal/session";
import {
  chapterHealth,
  execLinks,
  fellowship,
  memberResources,
  opportunities,
  orgStats,
  reviewQueue,
  roleLabels,
  type MemberSession,
} from "@/lib/portal/mock-data";

function Card({ title, icon: Icon, children, className = "" }: { title: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-lg bg-white p-6 border border-navy/10 ${className}`}>
      <h2 className="flex items-center gap-2 font-display font-medium text-xl text-navy">
        <Icon className="h-5 w-5 text-berry" /> {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const healthColor: Record<string, string> = {
  Active: "bg-emerald-100 text-emerald-800",
  "At-risk": "bg-amber-100 text-amber-800",
  Dormant: "bg-rose-100 text-rose-800",
};

function MemberView() {
  const pct = Math.round((fellowship.week / fellowship.totalWeeks) * 100);
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card title={fellowship.cohort} icon={GraduationCap} className="lg:col-span-2">
        <div className="flex items-center justify-between text-sm text-navy/70">
          <span>Week {fellowship.week} of {fellowship.totalWeeks}</span>
          <span>{pct}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-soft">
          <div className="h-2 rounded-full bg-hot" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-5 rounded-lg bg-cream p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-widest text-berry">Next session</div>
          <div className="mt-1 font-semibold text-navy">{fellowship.nextSession.title}</div>
          <div className="text-navy/70">{fellowship.nextSession.when}</div>
        </div>
        <ul className="mt-4 space-y-2 text-sm">
          {fellowship.assignments.map((a) => (
            <li key={a.title} className="flex items-center gap-3">
              {a.done ? <CheckCircle2 className="h-4 w-4 text-berry" /> : <Circle className="h-4 w-4 text-navy/30" />}
              <span className={a.done ? "text-navy/50 line-through" : "text-navy"}>{a.title}</span>
              <span className="ml-auto text-xs text-navy/50">Due {a.due}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="My chapter" icon={Users}>
        <p className="text-sm text-navy/70">Columbia University · 44 members</p>
        <Link href="/events" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-berry hover:underline">
          <CalendarDays className="h-4 w-4" /> See upcoming chapter events
        </Link>
      </Card>

      <Card title="Opportunities board" icon={Briefcase} className="lg:col-span-2">
        <ul className="divide-y divide-hot/10 text-sm">
          {opportunities.map((o) => (
            <li key={o.role} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3">
              <span className="font-semibold text-navy">{o.role}</span>
              <span className="text-navy/60">{o.org}</span>
              <span className="rounded-full bg-soft px-2 py-0.5 text-xs font-semibold text-navy">{o.type}</span>
              <span className="ml-auto text-xs text-navy/50">Apply by {o.deadline}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Member resources" icon={BookOpen}>
        <ul className="space-y-2 text-sm">
          {memberResources.map((r) => (
            <li key={r.title} className="flex items-start gap-2">
              <span className="mt-0.5 rounded-full bg-cream px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-berry">{r.tag}</span>
              <span className="text-navy">{r.title}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function ExecView() {
  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {orgStats.map((s) => (
          <div key={s.label} className="rounded-lg bg-white p-5 text-center border border-navy/10">
            <div className="font-display text-3xl text-navy">{s.value}</div>
            <div className="mt-1 text-xs uppercase tracking-widest text-navy/60">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Website event review queue" icon={ClipboardCheck} className="lg:col-span-2">
          <p className="mb-3 text-xs text-navy/60">Events chapters submitted in Notion. Approving sets Site status to Approved and they appear on /events.</p>
          <ul className="divide-y divide-hot/10 text-sm">
            {reviewQueue.map((e) => (
              <li key={e.title} className="flex flex-wrap items-center gap-3 py-3">
                <span className="font-semibold text-navy">{e.title}</span>
                <span className="text-navy/60">{e.chapter} · {e.date}</span>
                <span className="ml-auto flex gap-2">
                  <button className="rounded-full bg-hot px-3 py-1 text-xs font-semibold text-navy hover:bg-navy hover:text-white" title="Prototype only">Approve</button>
                  <button className="rounded-full border border-hot/40 px-3 py-1 text-xs font-semibold text-berry" title="Prototype only">Not for site</button>
                </span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Exec quick links" icon={ExternalLink}>
          <ul className="space-y-2 text-sm">
            {execLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className="font-semibold text-berry hover:underline">{l.label} →</a>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Chapter health" icon={HeartPulse} className="lg:col-span-3">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-widest text-navy/50">
                <tr>
                  <th className="py-2 pr-4 font-semibold">Chapter</th>
                  <th className="py-2 pr-4 font-semibold">Status</th>
                  <th className="py-2 pr-4 font-semibold">Last check-in</th>
                  <th className="py-2 font-semibold">Members</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hot/10">
                {chapterHealth.map((c) => (
                  <tr key={c.chapter}>
                    <td className="py-3 pr-4 font-semibold text-navy">{c.chapter}</td>
                    <td className="py-3 pr-4"><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${healthColor[c.status]}`}>{c.status}</span></td>
                    <td className="py-3 pr-4 text-navy/70">{c.lastCheckIn}</td>
                    <td className="py-3 text-navy/70">{c.members}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
      <h2 className="mt-12 font-display font-medium text-2xl text-navy">Member view</h2>
      <p className="mt-1 text-sm text-navy/60">Executives also see everything regular members see.</p>
      <div className="mt-6">
        <MemberView />
      </div>
    </>
  );
}

export function PortalDashboard() {
  const session = useMockSession();
  const router = useRouter();
  // true only on the client (localStorage-backed mock session isn't available on the server)
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (mounted && !session) router.replace("/portal/login");
  }, [mounted, session, router]);

  if (!mounted || !session) return <div className="min-h-[60vh]" />;

  const s: MemberSession = session;
  const isExec = s.role === "executive";

  return (
    <div className="bg-cream">
      <div className="border-b border-dashed border-hot/40 bg-soft/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-6 py-2 text-xs text-navy/80">
          <span className="font-semibold uppercase tracking-widest text-berry">Prototype</span>
          <span>Mock login, no real accounts. Viewing as <strong>{roleLabels[s.role]}</strong>.</span>
          <button onClick={() => signInAs(isExec ? "demo-member" : "demo-exec")} className="ml-auto inline-flex items-center gap-1 font-semibold text-berry hover:underline">
            <ArrowRightLeft className="h-3.5 w-3.5" /> Switch to {isExec ? "Member" : "Executive"} view
          </button>
        </div>
      </div>
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${isExec ? "bg-hot text-white" : "bg-soft text-navy"}`}>
              {isExec ? <Crown className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
              {roleLabels[s.role]}{s.title ? ` · ${s.title}` : ""}
            </span>
            <h1 className="mt-3 font-display text-4xl text-navy sm:text-5xl">Welcome back, {s.name.split(" ")[0]}</h1>
            <p className="mt-2 text-navy/70">{s.chapter} · Member since {s.joined}</p>
          </div>
          <button
            onClick={() => {
              signOut();
              router.push("/");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-hot/40 px-4 py-2 text-sm font-semibold text-berry hover:bg-soft"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
        <div className="mt-10">{isExec ? <ExecView /> : <MemberView />}</div>
      </section>
    </div>
  );
}
