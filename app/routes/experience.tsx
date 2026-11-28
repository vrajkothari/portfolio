import ExperienceList from '~/components/ExperienceList';
import { metadata } from '~/lib/seo';
export default function Experience() {
  return (
    <div className="page-container py-16">
      <div className="section-heading">
        <p className="eyebrow">Engineering experience</p>
        <h1>Production software. Applied AI.</h1>
        <p>Full-stack engineering, AI assistants, and model evaluation infrastructure.</p>
      </div>
      <ExperienceList />
    </div>
  );
}

export const meta = () => metadata('/experience');
