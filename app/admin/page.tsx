import { Database, FileVideo, FolderKanban, LockKeyhole, UploadCloud, UsersRound } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const modules = [
  { title: "Manage experts", icon: UsersRound, meta: "Create profiles, roles, biographies, images, and interview links." },
  { title: "Upload interviews", icon: FileVideo, meta: "Store interview videos and subtitle metadata." },
  { title: "Add research articles", icon: FolderKanban, meta: "Publish methods, findings, diagrams, and bilingual summaries." },
  { title: "Upload PDF resources", icon: UploadCloud, meta: "Cloudinary-compatible storage hooks and downloadable files." },
  { title: "Manage categories", icon: Database, meta: "Experts, research articles, resources, and videos." },
  { title: "Authentication ready", icon: LockKeyhole, meta: "Prepared for protected CMS routes and editorial permissions." }
];

export default function AdminPage() {
  return (
    <section className="min-h-screen bg-obsidian pt-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Admin Dashboard"
          title="Future-ready CMS architecture."
          body="A private editorial surface prepared for PostgreSQL models, authentication, file uploads, and media management."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module) => (
            <article key={module.title} className="cinematic-card">
              <module.icon className="text-gold" />
              <h2 className="mt-7 font-display text-xl font-semibold">{module.title}</h2>
              <p className="mt-3 leading-7 text-white/60">{module.meta}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
