import { Download, FileText, ShoppingBag } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { resources } from "@/lib/data";

export default function FilmmakersToolkitPage() {
  return (
    <section className="min-h-screen bg-obsidian pt-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Filmmakers Toolkit"
          title="A resource library for independent filmmakers and film students."
          body="Guides, camera techniques, composition worksheets, visual storytelling notes, research papers, and downloadable learning resources."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {resources.map((resource) => (
            <article key={resource.title} className="cinematic-card">
              <resource.icon className="text-gold" size={28} />
              <p className="mt-8 text-xs uppercase tracking-[0.18em] text-white/42">{resource.type}</p>
              <h2 className="mt-3 font-display text-2xl font-semibold">{resource.title}</h2>
              <p className="mt-3 leading-7 text-white/60">{resource.meta}</p>
              <div className="mt-7 flex gap-3">
                <button className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/72 hover:border-gold/50">
                  <FileText size={16} />
                  View PDF
                </button>
                <button className="inline-flex items-center gap-2 bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-fog">
                  <Download size={16} />
                  Download
                </button>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 border border-gold/30 bg-gold/10 p-6">
          <ShoppingBag className="text-gold" />
          <h2 className="mt-5 font-display text-2xl font-semibold">Premium guide marketplace ready</h2>
          <p className="mt-3 max-w-3xl leading-7 text-white/62">
            The resource model is prepared for paid ebooks, premium filmmaking guides, gated downloads, and creator-owned educational products.
          </p>
        </div>
      </div>
    </section>
  );
}
