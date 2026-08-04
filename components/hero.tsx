"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, FlaskConical, ScanSearch } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Hero() {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 700], [1, 1.13]);
  const y = useTransform(scrollY, [0, 700], [0, 120]);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <Image
          src="/images/cinematic-hero.png"
          alt="Cinematic studio camera with projected film frames"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.94)_0%,rgba(5,5,5,0.66)_45%,rgba(5,5,5,0.28)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-20 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="eyebrow">FrameStalk</p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] text-fog sm:text-7xl lg:text-8xl">
            Decoding the Impact of Cinematography
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
            A research-based platform exploring how framing, composition, and visual storytelling influence audience perception.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/research-insights" className="inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 text-sm font-semibold text-black transition hover:bg-fog">
              <ScanSearch size={18} />
              Explore The Frames
            </Link>
            <Link href="/interactive-lab" className="inline-flex items-center justify-center gap-2 border border-white/18 bg-white/6 px-5 py-3 text-sm font-semibold text-fog transition hover:border-gold/70 hover:text-gold">
              <FlaskConical size={18} />
              Enter Interactive Lab
            </Link>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/46">
        Scroll
        <ArrowDown size={18} className="animate-bounce text-gold" />
      </div>
    </section>
  );
}
