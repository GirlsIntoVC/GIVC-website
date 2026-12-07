"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const SCRIPT_SRC = "https://www.instagram.com/embed.js";

/** Instagram's official embed for a public post or reel (no token needed). */
export function InstagramEmbed({ url, captioned = false }: { url: string; captioned?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const process = () => window.instgrm?.Embeds.process();
    if (window.instgrm) {
      process();
      return;
    }
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener("load", process);
    return () => script?.removeEventListener("load", process);
  }, [url]);

  return (
    <div ref={ref} className="w-full [&_iframe]:!min-w-0 [&_iframe]:!rounded-lg">
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        {...(captioned ? { "data-instgrm-captioned": "" } : {})}
        style={{ background: "#fff", border: 0, borderRadius: 16, margin: 0, maxWidth: 540, minWidth: 0, width: "100%" }}
      >
        <a href={url} target="_blank" rel="noopener noreferrer" className="block p-6 text-center text-sm font-semibold text-berry">
          View this post on Instagram
        </a>
      </blockquote>
    </div>
  );
}
