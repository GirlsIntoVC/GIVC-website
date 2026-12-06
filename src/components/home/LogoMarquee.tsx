import type { LogoItem } from "@/content/site";

export function LogoMarquee({ items }: { items: LogoItem[] }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="marquee-track flex w-max gap-16 py-4">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex h-28 shrink-0 items-center justify-center whitespace-nowrap font-display text-xl italic text-navy/70">
            {item.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                style={{ maxHeight: `${(item.scale ?? 1) * 68}px`, maxWidth: `${(item.scale ?? 1) * 240}px` }}
                className="object-contain opacity-90 transition-opacity hover:opacity-100"
              />
            ) : (
              item.label
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
