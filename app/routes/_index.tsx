import { Link } from '@remix-run/react';

import ContactModal from '~/components/ContactModal';
import { TypewriterText } from '~/components/InteractiveText';
import { metadata } from '~/lib/seo';

export default function Index() {
  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[65vh] flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="surface w-16 h-16 mx-auto mb-6 flex items-center justify-center text-cyan-300 text-xl font-bold">
              VK
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-100">
            Hi, I'm Vraj Kothari
          </h1>

          <p className="text-2xl md:text-3xl text-slate-300 mb-4">
            Software engineer focused on applied AI and full-stack systems.
          </p>

          <div className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            <TypewriterText
              text="At Georgia Tech, I study Computer Science in the BS/MS program. At Shopify, I worked across customer experience, an AI assistant, and AI/ML infrastructure. I’m interested in the engineering that makes AI systems useful in production."
              speed={28}
              className="inline-block"
            />
          </div>

          <div className="flex gap-4 justify-center flex-wrap">
            <ContactModal />
            <Link to="/experience" className="button-primary">
              Explore Experience
            </Link>
            <Link to="/projects" className="button-secondary">
              View My Work
            </Link>
            <Link
              to="/resume"
              className="px-8 py-3 bg-slate-800 text-cyan-400 border-2 border-cyan-500 rounded-lg font-semibold hover:bg-slate-700 transition-all"
            >
              View Resume
            </Link>
          </div>
        </div>
      </section>

      <section className="page-container py-12">
        <div className="section-heading">
          <h2>Engineering across disciplines</h2>
          <p>Explore my experience and projects.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              title: 'Software engineering',
              to: '/experience',
              text: 'Shopify, URBN, CBORD, and Snap',
            },
            {
              title: 'AI & machine learning',
              to: '/projects',
              text: 'Brain tumor detection, LiDAR, and AI checkout',
            },
            {
              title: 'Georgia Tech',
              to: '/education',
              text: 'Computer Science · BS/MS · Artificial Intelligence',
            },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="surface p-6 block">
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-slate-300">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="page-container py-12">
        <article className="surface p-8">
          <p className="eyebrow">Featured project · February 2026</p>
          <h2 className="mt-3 mb-4">AI Agent Arena</h2>
          <p className="text-slate-300 max-w-2xl">
            A real-time platform where engineers compete against prompt-engineered AI agents.
            Streaming code generation, sandboxed Python execution, and correctness-gated scoring.
          </p>
          <Link to="/projects" className="button-secondary mt-6">
            Explore projects
          </Link>
        </article>
      </section>
      <section className="page-container py-12">
        <div className="section-heading">
          <h2>From product workflows to AI infrastructure</h2>
          <p>Three team experiences during my Shopify internship, August 2025 – August 2026.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              title: 'Full-stack engineering',
              text: 'Self-service tools and production support workflows.',
            },
            {
              title: 'Applied AI',
              text: 'Intent classification and targeted AI-assisted writing.',
            },
            {
              title: 'AI/ML infrastructure',
              text: 'Model evaluation, inference-cost analysis, and data quality.',
            },
          ].map((item) => (
            <article className="surface p-6" key={item.title}>
              <h3 className="text-xl mb-3">{item.title}</h3>
              <p className="text-slate-300">{item.text}</p>
            </article>
          ))}
        </div>
        <Link className="button-secondary mt-6" to="/experience">
          Read about my contributions
        </Link>
      </section>
      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Get in touch</h2>
          <p className="text-xl mb-8 opacity-90">
            For software engineering and applied AI opportunities, reach me by email.
          </p>
          <a
            href="mailto:vrjkothari22@gmail.com"
            className="inline-block px-8 py-3 bg-slate-900 text-cyan-400 rounded-lg font-semibold hover:bg-slate-800 transition-all"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </div>
  );
}

export const meta = () => metadata('/');
