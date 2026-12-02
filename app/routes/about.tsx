import { skills } from '~/data/portfolio';
import { metadata } from '~/lib/seo';
export default function About() {
  return (
    <div className="page-container py-16">
      <div className="section-heading">
        <p className="eyebrow">About me</p>
        <h1>Building useful software, across the stack.</h1>
      </div>
      <div className="about-intro">
        <p className="text-xl text-neutral-300">
          I’m Vraj Kothari, a Computer Science student in Georgia Tech’s BS/MS program,
          concentrating in Intelligence and AI. I’m interested in AI/ML, full-stack engineering, and
          scalable systems.
        </p>
        <p className="text-neutral-300">
          At Shopify, I worked across customer experience, an AI assistant, and AI/ML platform
          engineering. My experience at URBN and CBORD spans frontend reliability, payments, cloud
          services, and full-stack development.
        </p>
      </div>
      <h2 className="mb-6">Technical toolkit</h2>
      <div className="toolkit-list">
        {Object.entries(skills).map(([name, values]) => (
          <section className="toolkit-row" key={name}>
            <h3 className="text-lg font-semibold mb-4">{name}</h3>
            <p className="text-neutral-300 leading-loose">{values.join(' · ')}</p>
          </section>
        ))}
      </div>
      <section className="editorial-note">
        <h2 className="mb-4">Beyond engineering</h2>
        <p className="text-neutral-300">
          Outside of code, I enjoy rock climbing and weightlifting. My interests also include drones
          and technical theater.
        </p>
        <a className="button-secondary mt-6" href="/personal">
          More about my interests
        </a>
      </section>
    </div>
  );
}

export const meta = () => metadata('/about');
