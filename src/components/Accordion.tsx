import { ChevronDown } from "lucide-react";

/** Lightweight accessible accordion item using native <details>. */
export function AccordionItem({ summary, children, className = "" }: { summary: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <details className={`group ${className}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
        <span className="flex-1">{summary}</span>
        <ChevronDown className="h-4 w-4 shrink-0 text-navy/60 transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="pb-4 text-sm">{children}</div>
    </details>
  );
}
