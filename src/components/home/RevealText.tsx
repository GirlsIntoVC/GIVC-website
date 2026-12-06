"use client";

import { useEffect, useRef, useState } from "react";

export function RevealText({ text, className = "", stagger = 40 }: { text: string; className?: string; stagger?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const parts = text.split(/(\s+)/);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      <p className="inline">
        {parts.map((w, i) =>
          /^\s+$/.test(w) ? (
            <span key={i}>{w}</span>
          ) : (
            <span
              key={i}
              className="inline-block transition-all duration-700 ease-out motion-reduce:transition-none"
              style={{ opacity: shown ? 1 : 0, transform: shown ? "translateY(0)" : "translateY(14px)", transitionDelay: `${(i / 2) * stagger}ms` }}
            >
              {w}
            </span>
          ),
        )}
      </p>
    </div>
  );
}
