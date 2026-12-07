"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { ProgramQuiz } from "./ProgramQuiz";

// Collapsed by default. Opening it shows the quiz in a large dialog so it has room.
export function QuizLauncher() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="flex w-full items-center justify-between gap-4 rounded-xl border border-navy/10 bg-white px-6 py-5 text-left transition hover:border-hot"
      >
        <span>
          <span className="block font-display text-xl text-navy">Not sure which program fits?</span>
          <span className="block text-sm text-navy/60">7 quick questions about how you think and work</span>
        </span>
        <span className="shrink-0 rounded-full bg-hot px-5 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Start quiz</span>
      </button>
      <dialog
        ref={ref}
        aria-label="Program quiz"
        className="m-auto w-[min(960px,94vw)] rounded-lg bg-cream p-0 text-navy backdrop:bg-navy/60"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close(); // click on backdrop closes
        }}
      >
        <div className="relative min-h-[70vh] p-8 sm:p-14">
          <button type="button" onClick={() => ref.current?.close()} aria-label="Close quiz" className="absolute right-5 top-5 rounded-full p-2 text-navy/70 hover:bg-soft hover:text-navy">
            <X className="h-6 w-6" />
          </button>
          <ProgramQuiz large />
        </div>
      </dialog>
    </>
  );
}
