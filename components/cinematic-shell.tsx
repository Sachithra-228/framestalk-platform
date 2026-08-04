"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function CinematicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const onMove = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      {!loaded && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-obsidian">
          <div className="relative h-20 w-20 animate-reel rounded-full border border-gold/50">
            <span className="absolute left-1/2 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-gold/80" />
            <span className="absolute bottom-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-gold/80" />
            <span className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-gold/80" />
            <span className="absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-gold/80" />
          </div>
        </div>
      )}
      <div className="film-grain animate-grain" />
      <div className="focus-cursor" />
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, clipPath: "inset(0 48% 0 48%)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0% 0 0%)" }}
          exit={{ opacity: 0, clipPath: "inset(0 50% 0 50%)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
    </>
  );
}
