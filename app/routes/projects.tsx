import { useState } from 'react';

import FloatingCard from '~/components/FloatingCard';
import { TypewriterText } from '~/components/InteractiveText';
import { ScrollReveal } from '~/components/ParallaxElement';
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

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4 text-slate-100">My Projects</h1>
        <p className="text-xl text-slate-300 mb-8">
          <TypewriterText
            text="Independent projects and selected engineering work, from real-time AI systems to applied machine learning."
            speed={35}
          />
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((option) => (
            <button
              key={option}
              onClick={() => setCategory(option)}
              aria-pressed={category === option}
              className="px-4 py-2 bg-slate-900 border-2 border-slate-700 rounded-lg font-medium text-slate-200 hover:border-teal-600 hover:text-cyan-300 transition-all"
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <p className="text-slate-400 mb-6" role="status">
        {projects.filter((p) => category === 'All' || p.category === category).length} projects ·{' '}
        {category}
      </p>
      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {projects
          .filter((project) => category === 'All' || project.category === category)
          .map((project) => (
            <ScrollReveal
              key={project.title}
              className="bg-slate-900 rounded-2xl overflow-hidden transition-all border border-slate-700"
            >
              <FloatingCard className="block">
                {/* Project Image/Icon */}
                <div className="h-48 flex items-center justify-center text-7xl">
                  {project.media ? (
                    <img
                      src={project.media.src}
                      alt={project.media.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span aria-hidden="true">{project.image}</span>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  {project.featured && <p className="eyebrow">Featured independent project</p>}
                  {project.context && (
                    <p className="text-sm text-slate-400 mb-2">{project.context}</p>
                  )}
                  <div className="flex items-start justify-between mb-3">
                    <h2 className="text-xl font-bold text-slate-100 flex-1">{project.title}</h2>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-slate-800 text-cyan-300 rounded-full text-sm font-semibold">
                      {project.category}
                    </span>
                    <span className="text-sm text-slate-400">{project.timeframe}</span>
                  </div>

                  <p className="text-slate-300 mb-4 leading-relaxed text-sm">
                    {project.description}
                  </p>

                  {project.details && (
                    <details className="mb-5 text-sm">
                      <summary className="cursor-pointer text-cyan-300 py-2">
                        Engineering notes
                      </summary>
                      <dl className="space-y-3 mt-3">
                        {project.details.map((d) => (
                          <div key={d.label}>
                            <dt className="font-semibold">{d.label}</dt>
                            <dd className="text-slate-300 mt-1">{d.text}</dd>
                          </div>
                        ))}
                      </dl>
                    </details>
                  )}
                  <div className="flex flex-wrap gap-3 mb-5">
                    {project.links.github && (
                      <a
                        className="button-secondary"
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
                        className="button-secondary"
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Try ${project.title}`}
                      >
                        Live demo
                      </a>
                    )}
                  </div>
                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-slate-800 text-slate-300 rounded text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-4 mb-4 text-sm text-slate-300">
                    {Object.entries(project.stats).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-1">
                        <span className="font-semibold">{key}:</span>
                        <span>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FloatingCard>
            </ScrollReveal>
          ))}
      </div>

      {/* CTA Section */}
      <ScrollReveal className="rounded-2xl p-8 md:p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Want to Collaborate?</h2>
        <p className="text-lg opacity-90 mb-6">
          I'm always interested in working on exciting projects, especially in AI/ML, robotics, and
          full-stack development!
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="mailto:vrjkothari22@gmail.com"
            className="px-6 py-3 bg-slate-900 text-cyan-300 rounded-lg font-medium hover:bg-slate-800 transition-all"
          >
            Get In Touch
          </a>
          <a
            href="https://github.com/vrajkothari"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-slate-800 text-white border-2 border-slate-700 rounded-lg font-medium hover:bg-slate-700 transition-all"
          >
            View GitHub
          </a>
        </div>
      </ScrollReveal>
    </div>
  );
}

export const meta = () => metadata('/projects');
