"use client";

import { ChevronDown, Languages } from "lucide-react";
import { useState } from "react";
import { researchCards } from "@/lib/data";

export function ResearchExplorer() {
  const [language, setLanguage] = useState<"english" | "sinhala">("english");
  const [open, setOpen] = useState(researchCards[0].title);

  return (
    <div>
      <div className="mb-8 inline-flex border border-white/10 bg-white/5 p-1">
        {(["english", "sinhala"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setLanguage(item)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm capitalize ${language === item ? "bg-gold text-black" : "text-white/65"}`}
          >
            <Languages size={16} />
            {item === "english" ? "English" : "Sinhala"}
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {researchCards.map((card) => (
          <article key={card.title} className="cinematic-card">
            <button className="flex w-full items-center justify-between gap-4 text-left" onClick={() => setOpen(open === card.title ? "" : card.title)}>
              <span>
                <card.icon className="text-gold" />
                <span className="mt-5 block font-display text-2xl font-semibold">{card.title}</span>
              </span>
              <ChevronDown className={`shrink-0 transition ${open === card.title ? "rotate-180 text-gold" : "text-white/50"}`} />
            </button>
            {open === card.title ? (
              <div className="mt-6 space-y-6">
                <p className="leading-8 text-white/64">{language === "english" ? card.english : card.sinhala}</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="border border-white/10 bg-black/25 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/42">Finding</p>
                    <p className="mt-3 text-3xl font-semibold text-gold">{card.stats}</p>
                    <p className="mt-2 text-sm text-white/58">{card.statLabel}</p>
                  </div>
                  <div className="border border-white/10 bg-black/25 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/42">Diagram</p>
                    <div className="relative mt-4 aspect-video overflow-hidden bg-white/[0.03]">
                      <div className="absolute left-1/2 top-0 h-full w-px bg-gold/70" />
                      <div className="absolute left-0 top-1/2 h-px w-full bg-gold/70" />
                      <div className="absolute left-[18%] top-[26%] h-8 w-8 rounded-full border border-gold" />
                      <div className="absolute right-[18%] bottom-[26%] h-8 w-8 rounded-full border border-white/40" />
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
