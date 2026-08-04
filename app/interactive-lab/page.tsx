import { InteractiveLab } from "@/components/interactive-lab";
import { SectionHeading } from "@/components/section-heading";

export default function InteractiveLabPage() {
  return (
    <section className="min-h-screen bg-obsidian pt-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Interactive Lab"
          title="Analyze cinematography techniques inside the browser."
          body="Upload a frame, inspect rule-of-thirds alignment, adjust overlays, compare original and analyzed views, then collect a simple audience perception score."
        />
        <div className="mt-12">
          <InteractiveLab />
        </div>
      </div>
    </section>
  );
}
