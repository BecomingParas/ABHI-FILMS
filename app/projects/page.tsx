import { SiteHeader } from "@/components/site-header"
import { ProjectsHero } from "@/components/projects-hero"
import { ProjectsGrid } from "@/components/projects-grid"

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-lime-accent selection:text-black">
      <SiteHeader />
      <ProjectsHero />
      <ProjectsGrid />
    </main>
  )
}
