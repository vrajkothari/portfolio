import { useState } from 'react';

import { projects } from '~/data/projects';
import { metadata } from '~/lib/seo';
export default function Projects() {
  const [category, setCategory] = useState('All');
  const categories = [
    'All',
    'Machine Learning',
    'Robotics',
    'AI/LLM',
    'Full Stack',
    'Game Development',
    'Cloud/AI',
  ];
  const visible = projects.filter((p) => category === 'All' || p.category === category);
  return (
    <div className="page-container project-page">
      <header className="section-heading">
        <p className="eyebrow">Selected work</p>
        <h1>My Projects</h1>
        <p>
          Independent projects and selected engineering work, from real-time AI systems to applied
          machine learning.
        </p>
      </header>
      <div className="project-filters" aria-label="Filter projects">
        {categories.map((option) => (
          <button
            key={option}
            onClick={() => setCategory(option)}
            aria-pressed={category === option}
          >
            {option}
          </button>
        ))}
      </div>
      <p role="status" className="project-count meta-text">
        {visible.length} projects · {category}
      </p>
      <div className="project-list">
        {visible.map((project) => (
          <article
            key={project.title}
            className={project.featured ? 'project-entry project-featured' : 'project-entry'}
          >
            <div className="project-meta">
              <p className="eyebrow">
                {project.featured ? 'Featured independent project' : project.context}
              </p>
              <p className="meta-text">{project.category}</p>
              <p className="meta-text">{project.timeframe}</p>
            </div>
            <div className="project-content">
              <h2>{project.title}</h2>
              {project.media && (
                <img
                  src={project.media.src}
                  alt={project.media.alt}
                  loading="lazy"
                  className="project-media"
                />
              )}
              <p className="project-description">{project.description}</p>
              {project.details && (
                <details>
                  <summary>Engineering notes</summary>
                  <dl>
                    {project.details.map((d) => (
                      <div key={d.label}>
                        <dt>{d.label}</dt>
                        <dd>{d.text}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              )}
              <p className="technology-line">{project.technologies.join(' / ')}</p>
              <div className="project-links">
                {project.links.github && (
                  <a
                    className="text-link"
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} repository`}
                  >
                    GitHub repository
                  </a>
                )}
                {project.links.live && (
                  <a
                    className="text-link"
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Try ${project.title}`}
                  >
                    Live demo
                  </a>
                )}
              </div>
              {Object.keys(project.stats).length > 0 && (
                <p className="project-results meta-text">
                  {Object.entries(project.stats)
                    .map(([key, value]) => `${key}: ${value}`)
                    .join(' · ')}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
      <section className="editorial-note">
        <h2>Have a project in mind?</h2>
        <p>Get in touch about AI/ML, robotics, or full-stack development.</p>
        <a href="mailto:vrjkothari22@gmail.com" className="text-link">
          vrjkothari22@gmail.com
        </a>
      </section>
    </div>
  );
}
export const meta = () => metadata('/projects');
