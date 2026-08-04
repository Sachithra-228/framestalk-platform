import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { VideoCard } from "@/components/video-card";
import { experts } from "@/lib/data";

const categories = ["Directors' View", "Cinematographers' Insights", "Film Students' Perspectives"];

export default function ExpertPerspectivesPage() {
  return (
    <section className="min-h-screen bg-obsidian pt-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Expert Perspectives"
          title="Collected interviews and voice cuts from filmmakers."
          body="A cinematic archive for professional conversations about framing decisions, audience interpretation, and the practice of visual storytelling."
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <span key={category} className="border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/68">{category}</span>
          ))}
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {experts.map((expert) => (
            <article key={expert.name} className="cinematic-card">
              <div className="relative h-56 overflow-hidden border border-white/10">
                <Image src={expert.image} alt={expert.name} fill className="object-cover transition duration-700 hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.18em] text-gold">{expert.category}</p>
              <h2 className="mt-3 font-display text-2xl font-semibold">{expert.name}</h2>
              <p className="mt-1 text-white/54">{expert.role}</p>
              <p className="mt-4 text-sm leading-7 text-white/60">{expert.bio}</p>
              <div className="mt-5">
                <p className="text-sm font-semibold text-fog">Topic: {expert.topic}</p>
                <ul className="mt-3 space-y-2 text-sm text-white/58">
                  {expert.points.map((point) => <li key={point}>- {point}</li>)}
                </ul>
              </div>
              <div className="mt-6">
                <VideoCard image={expert.image} title={expert.name} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
