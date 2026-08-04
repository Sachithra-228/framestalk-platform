"use client";

import Image from "next/image";
import { BarChart3, Eye, Grid3X3, Upload } from "lucide-react";
import { useMemo, useState } from "react";

const questions = [
  "How balanced does this composition feel?",
  "How strongly does the frame guide your attention?",
  "How emotionally comfortable is the visual arrangement?"
];

export function InteractiveLab() {
  const [image, setImage] = useState<string | null>(null);
  const [grid, setGrid] = useState(true);
  const [opacity, setOpacity] = useState(55);
  const [compare, setCompare] = useState(false);
  const [rating, setRating] = useState(3);
  const average = useMemo(() => Number(((rating + 3.7 + 4.1) / 3).toFixed(1)), [rating]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="cinematic-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Rule of Thirds Analyzer</p>
            <h2 className="mt-3 font-display text-2xl font-semibold">Upload a frame and inspect its visual balance.</h2>
          </div>
          <label className="inline-flex items-center gap-2 bg-gold px-4 py-3 text-sm font-semibold text-black transition hover:bg-fog">
            <Upload size={17} />
            Upload Image
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) setImage(URL.createObjectURL(file));
              }}
            />
          </label>
        </div>
        <div className="mt-7 overflow-hidden border border-white/10 bg-black">
          <div className={`relative aspect-video ${compare ? "grid grid-cols-2" : ""}`}>
            <FramePreview image={image} grid={false} opacity={opacity} />
            {compare ? null : <FramePreview image={image} grid={grid} opacity={opacity} overlay />}
            {compare ? <FramePreview image={image} grid={grid} opacity={opacity} overlay /> : null}
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <button onClick={() => setGrid((value) => !value)} className="flex items-center justify-center gap-2 border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/76 hover:border-gold/50">
            <Grid3X3 size={17} />
            Grid {grid ? "On" : "Off"}
          </button>
          <label className="border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/76">
            Opacity {opacity}%
            <input className="mt-3 w-full accent-gold" type="range" min="15" max="90" value={opacity} onChange={(event) => setOpacity(Number(event.target.value))} />
          </label>
          <button onClick={() => setCompare((value) => !value)} className="flex items-center justify-center gap-2 border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/76 hover:border-gold/50">
            <Eye size={17} />
            Compare
          </button>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {["Upper-left power point", "Center tension zone", "Lower-right exit path"].map((point) => (
            <div key={point} className="border-l border-gold/70 bg-white/[0.03] px-4 py-3 text-sm text-white/65">{point}</div>
          ))}
        </div>
      </section>
      <aside className="cinematic-card">
        <p className="eyebrow">Audience Perspective Test</p>
        <h2 className="mt-3 font-display text-2xl font-semibold">Likert evaluation</h2>
        <div className="mt-7 space-y-6">
          {questions.map((question) => (
            <div key={question}>
              <p className="text-sm text-white/72">{question}</p>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => setRating(value)}
                    className={`aspect-square border text-sm ${rating === value ? "border-gold bg-gold text-black" : "border-white/10 bg-white/5 text-white/68"}`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 border border-white/10 bg-black/30 p-5">
          <div className="flex items-center gap-3">
            <BarChart3 className="text-gold" />
            <div>
              <p className="text-sm text-white/52">Average audience score</p>
              <p className="text-4xl font-semibold text-fog">{average}/5</p>
            </div>
          </div>
          <div className="mt-6 h-3 overflow-hidden bg-white/10">
            <div className="h-full bg-gold transition-all" style={{ width: `${average * 20}%` }} />
          </div>
          <p className="mt-5 text-sm leading-6 text-white/58">1 - Very uncomfortable, 2 - Uncomfortable, 3 - Neutral, 4 - Comfortable, 5 - Very comfortable.</p>
        </div>
      </aside>
    </div>
  );
}

function FramePreview({ image, grid, opacity, overlay = false }: { image: string | null; grid: boolean; opacity: number; overlay?: boolean }) {
  return (
    <div className={`${overlay ? "absolute inset-0" : "relative h-full"} overflow-hidden`}>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="Uploaded composition preview" className="h-full w-full object-contain" />
      ) : (
        <Image src="/images/cinematic-hero.png" alt="Sample frame for composition analysis" fill className="object-cover" sizes="(min-width: 1024px) 60vw, 100vw" />
      )}
      {grid ? (
        <div className="absolute inset-0" style={{ opacity: opacity / 100 }}>
          <div className="absolute left-1/3 top-0 h-full w-px bg-gold" />
          <div className="absolute left-2/3 top-0 h-full w-px bg-gold" />
          <div className="absolute left-0 top-1/3 h-px w-full bg-gold" />
          <div className="absolute left-0 top-2/3 h-px w-full bg-gold" />
          <span className="absolute left-1/3 top-1/3 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
          <span className="absolute left-2/3 top-1/3 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
          <span className="absolute left-1/3 top-2/3 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
          <span className="absolute left-2/3 top-2/3 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
        </div>
      ) : null}
    </div>
  );
}
