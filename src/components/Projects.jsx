import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projectPath, projects } from '../content'
import { Link } from '../router'
import { ArrowLink, Eyebrow, Lines, Reveal } from './ui'

/** One showcase tile: the site's front page on top, its name underneath. Opens the project's own page; the pill opens the live site. */
function ProjectCard({ project, index, columns = 2 }) {
  const track = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }
  return (
    <Reveal as="li" className="project-cell" delay={(index % columns) * 120}>
      <article className="project-card" onPointerMove={track}>
        <Link className="project-link" href={projectPath(project)}>
          <div className="project-shot">
            <img src={`/assets/projects/${project.slug}.webp`} alt={`Front page of the ${project.name} website`} width="1200" height="750" loading="lazy" decoding="async" />
          </div>
          <div className="project-name">
            <span className="project-no">{project.no}</span>
            <h3>{project.name}</h3>
            <span className="project-kind">{project.kind}</span>
          </div>
        </Link>
        <a className="project-visit" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit the live ${project.name} site`}>
          Visit site <ArrowUpRight size={15} strokeWidth={1.6} />
        </a>
      </article>
    </Reveal>
  )
}

export function ProjectGrid() {
  return (
    <section className="projects section-pad">
      <div className="section-shell">
        <ul className="project-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Home page teaser: the first few projects and a link to the rest. */
export default function ProjectsTeaser({ count = 4 }) {
  return (
    <section className="projects projects-teaser section-pad">
      <div className="section-shell">
        <div className="section-intro">
          <div>
            <Eyebrow>SELECTED WORK</Eyebrow>
            <Lines lines={['Built to be', <em key="s">seen.</em>]} />
          </div>
          <Reveal delay={200}>
            <ArrowLink href="/projects">All {projects.length} projects</ArrowLink>
          </Reveal>
        </div>
        <ul className="project-grid">
          {projects.slice(0, count).map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
