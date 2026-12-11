import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { cn } from "cn"
import { content, getProjectBySlug, type ProjectImage } from "@/lib/content"
import { ProjectGallery } from "@/components/project-gallery"
import { Reveal } from "@/components/reveal"
import { buttonVariants } from "@/components/ui/button"

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return content.projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}

  return {
    title: `${project.title} · ${content.name}`,
    description: project.details,
    openGraph: {
      title: `${project.title} · ${content.name}`,
      description: project.details,
    },
  }
}

function ProjectPageFallback() {
  return (
    <main className="px-6 pt-28 pb-24">
      <div className="mx-auto max-w-3xl">
        <div className="h-4 w-28 rounded bg-foreground/10" />
        <div className="project-gallery">
          <div className="project-caption" style={{ height: "4rem" }} />
          <div className="project-shot" style={{ height: "12rem" }} />
        </div>
      </div>
    </main>
  )
}

async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const liveUrl = project.href?.trim() || undefined
  const slides: ProjectImage[] = [
    {
      src: project.image,
      alt: project.imageAlt,
      //eyebrow: project.description,
      title: project.title,
      caption: project.details,
    },
    ...project.gallery.filter((image) => image.src !== project.image),
  ]

  return (
    <main className="px-6 pt-28 pb-24">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Back to work
            </Link>
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline" }), "inline-flex")}
              >
                Open live site
                <ArrowUpRight className="size-4" />
              </a>
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <ProjectGallery images={slides} />
        </Reveal>
      </div>
    </main>
  )
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectPageFallback />}>
      <ProjectContent params={params} />
    </Suspense>
  )
}
