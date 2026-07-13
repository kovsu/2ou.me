import { Metadata } from 'next'
import { projects } from '@/.velite'
import { ProjectRecord } from '@/components/ProjectRecord'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Personal projects and open source work I maintain.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Projects',
    description: 'Personal projects and open source work I maintain.',
    url: '/projects',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects',
    description: 'Personal projects and open source work I maintain.',
  },
}

export default function ProjectsPage() {
  const sections = [
    {
      title: 'Personal',
      items: projects.filter((project) => project.type === 'personal'),
    },
    {
      title: 'Maintained',
      items: projects.filter((project) => project.type === 'maintainer'),
    },
  ].filter((section) => section.items.length > 0)

  return (
    <div className="page-enter mx-auto mt-24 w-full max-w-content self-start">
      <header className="mb-16">
        <h1 className="text-page-32 font-medium text-foreground md:text-display-56">
          Projects
        </h1>
        <p className="mt-3 max-w-xl text-copy-16 text-muted-foreground md:text-copy-18">
          Personal projects and open source work I maintain.
        </p>
      </header>
      {sections.length > 0 ? (
        <div className="space-y-18">
          {sections.map((section) => (
            <section key={section.title} className="max-w-2xl">
              <h2 className="mb-4 text-copy-16 font-medium leading-6 text-accent">
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.items.map((project) => {
                  return (
                    <ProjectRecord
                      key={project.title}
                      title={project.title}
                      link={project.link}
                      description={project.description}
                    />
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <p className="text-copy-16 text-muted-foreground">No projects yet.</p>
      )}
    </div>
  )
}
