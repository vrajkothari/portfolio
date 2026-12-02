import { Link } from '@remix-run/react';

import ContactModal from '~/components/ContactModal';
import { experiences } from '~/data/portfolio';
import { metadata } from '~/lib/seo';
export default function Index() {
  return (
    <div className="page-container home-page">
      <section className="home-intro">
        <p className="eyebrow">Software engineering & applied AI</p>
        <h1>
          Vraj Kothari
          <span>
            Building across
            <br />
            software and AI.
          </span>
        </h1>
        <div className="intro-bottom">
          <p>
            Georgia Tech BS/MS Computer Science. Previously at Shopify, working across product
            engineering, AI assistants, and AI/ML infrastructure.
          </p>
          <div className="intro-actions">
            <Link to="/resume" className="button-primary">
              View Resume
            </Link>
            <ContactModal />
          </div>
        </div>
      </section>
      <section className="home-feature" aria-labelledby="featured-title">
        <div className="feature-caption">
          <p className="eyebrow">Selected independent work</p>
          <p className="meta-text">February 2026 · AI/LLM</p>
        </div>
        <article>
          <h2 id="featured-title">AI Agent Arena</h2>
          <p className="feature-lead">
            Engineers meet AI agents.
            <br />
            Code decides the outcome.
          </p>
          <p>
            A real-time platform for competitive programming against prompt-engineered AI agents.
            Parallel streaming code generation, sandboxed Python execution, and correctness-gated
            scoring.
          </p>
          <div className="feature-bottom">
            <p className="meta-text">React / TypeScript / Node.js / Socket.IO</p>
            <Link to="/projects" className="text-link">
              Explore projects
            </Link>
          </div>
        </article>
      </section>
      <section className="home-experience">
        <div className="section-top">
          <div>
            <p className="eyebrow">Selected experience</p>
            <h2>Engineering in practice.</h2>
          </div>
          <Link to="/experience" className="text-link">
            Full experience
          </Link>
        </div>
        {experiences.slice(0, 3).map((experience, index) => (
          <Link to="/experience" className="career-preview" key={experience.company}>
            <h3>{experience.company}</h3>
            <div>
              <p>{experience.role}</p>
              <p className="muted">
                {
                  [
                    'Customer experience, AI assistants, and AI/ML infrastructure.',
                    'Product interfaces and frontend reliability.',
                    'Payments, cloud services, and full-stack development.',
                  ][index]
                }
              </p>
            </div>
            <p className="meta-text">{experience.period.split(' · ')[0]}</p>
          </Link>
        ))}
      </section>
      <section className="home-closing">
        <p className="eyebrow">A little more</p>
        <h2>Curiosity beyond the code.</h2>
        <p>
          Intelligence and AI at Georgia Tech. Climbing, lifting, drones, and technical theater
          outside of it.
        </p>
        <div className="inline-links">
          <Link to="/about">About me</Link>
          <Link to="/education">Education</Link>
          <Link to="/personal">Away from the screen</Link>
        </div>
      </section>
    </div>
  );
}
export const meta = () => metadata('/');
