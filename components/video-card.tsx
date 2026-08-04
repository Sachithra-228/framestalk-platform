"use client";

import Image from "next/image";
import { Maximize2, Play, Subtitles } from "lucide-react";
import { useState } from "react";

export function VideoCard({ image, title }: { image: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="overflow-hidden border border-white/10 bg-black/45">
      <div className="relative aspect-video">
        <Image src={image} alt={`${title} interview thumbnail`} fill className="object-cover opacity-75" sizes="(min-width: 768px) 33vw, 100vw" />
        <button
          aria-label={`Play ${title}`}
          onClick={() => setPlaying(true)}
          className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold/70 bg-black/55 text-gold transition hover:bg-gold hover:text-black"
        >
          <Play size={26} fill="currentColor" />
        </button>
        {playing ? <div className="absolute inset-0 grid place-items-center bg-black/78 text-sm text-white/70">Interview preview player</div> : null}
      </div>
      <div className="space-y-3 p-4">
        <div className="h-1 overflow-hidden bg-white/10">
          <div className="h-full w-2/5 bg-gold" />
        </div>
        <div className="flex items-center justify-between text-xs text-white/52">
          <span>00:00</span>
          <div className="flex gap-3">
            <Subtitles size={16} />
            <Maximize2 size={16} />
          </div>
        </div>
      </div>
    </div>
  );
}
