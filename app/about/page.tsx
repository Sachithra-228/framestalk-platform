import { ShieldCheck, UserRound } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-obsidian pt-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About & Ethics"
          title="A research-led space for cinematic knowledge sharing."
          body="FrameStalk is shaped around academic care, contributor consent, and transparent educational use of film-related materials."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="cinematic-card">
            <UserRound className="text-gold" size={30} />
            <h2 className="mt-8 font-display text-3xl font-semibold">Researcher Profile</h2>
            <p className="mt-5 leading-8 text-white/64">
              A filmmaker and researcher exploring cinematography, visual storytelling, and audience perception.
            </p>
            <h3 className="mt-8 text-sm uppercase tracking-[0.18em] text-gold">Vision</h3>
            <p className="mt-3 leading-8 text-white/64">
              To create a knowledge-sharing platform for future filmmakers and cinema students.
            </p>
          </article>
          <article className="cinematic-card">
            <ShieldCheck className="text-gold" size={30} />
            <h2 className="mt-8 font-display text-3xl font-semibold">Ethics Section</h2>
            <p className="mt-5 leading-8 text-white/64">
              All interview materials, research content, and video materials are published for educational and research purposes. Content ownership belongs to respective creators. Permission and informed consent are obtained before publishing contributed materials.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
