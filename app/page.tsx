import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { features, researchCards } from "@/lib/data";
import { BarChart3, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="bg-obsidian">
        <div className="section-shell">
          <SectionHeading
            eyebrow="About FrameStalk"
            title="A digital archive for visual storytelling research."
            body="FrameStalk explores cinematography through academic research, expert perspectives, and interactive experiments. The platform collects insights from cinematographers, filmmakers, and film students to understand how visual choices influence storytelling and audience emotions."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="cinematic-card transition hover:-translate-y-1 hover:border-gold/40">
                <feature.icon className="text-gold" size={26} />
                <h3 className="mt-8 font-display text-xl font-semibold text-fog">{feature.title}</h3>
                <p className="mt-3 leading-7 text-white/60">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-white/10 bg-charcoal">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Research Lens"
            title="Built for students, researchers, and independent filmmakers."
            body="Every section is structured to connect theory with decisions that can be seen in an actual frame: balance, eye path, camera distance, rhythm, and interpretation."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {researchCards.map((card) => (
              <div key={card.title} className="cinematic-card">
                <card.icon className="text-gold" />
                <p className="mt-6 text-4xl font-semibold text-fog">{card.stats}</p>
                <h3 className="mt-4 font-display text-lg font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/58">{card.statLabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-obsidian">
        <div className="section-shell">
          <div className="grid gap-5 md:grid-cols-3">
            {["Interview archive", "Visual analysis lab", "Toolkit marketplace ready"].map((item) => (
              <div key={item} className="flex items-center gap-3 border-t border-white/10 py-5 text-white/70">
                <CheckCircle2 size={18} className="text-gold" />
                {item}
              </div>
            ))}
          </div>
          <div className="mt-10 border border-white/10 bg-white/[0.03] p-6">
            <BarChart3 className="text-gold" />
            <p className="mt-5 max-w-3xl text-lg leading-8 text-white/66">
              The platform is structured for future CMS, authentication, media uploads, PostgreSQL-backed content, and Cloudinary-compatible storage.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
