import { SectionHeading } from "@/components/section-heading";
import { ResearchExplorer } from "@/components/research-explorer";

const phases = ["Research Summary", "Research Methodology", "Findings", "Conclusion"];

export default function ResearchInsightsPage() {
  return (
    <section className="min-h-screen bg-obsidian pt-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Research Insights"
          title="A presentation layer for cinematography findings."
          body="FrameStalk connects theory, method, and viewer response through expandable bilingual research cards and visual summaries."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {phases.map((phase, index) => (
            <div key={phase} className="border border-white/10 bg-white/[0.04] p-5">
              <p className="text-3xl font-semibold text-gold">0{index + 1}</p>
              <p className="mt-4 text-sm font-semibold text-fog">{phase}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <ResearchExplorer />
        </div>
      </div>
    </section>
  );
}
