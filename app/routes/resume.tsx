import ExperienceList from '~/components/ExperienceList';
import ResumeDownloads from '~/components/ResumeDownloads';
import { skills } from '~/data/portfolio';
import { metadata } from '~/lib/seo';
export default function Resume() {
  return (
    <div className="page-container py-16">
      <div className="section-heading">
        <p className="eyebrow">Resume</p>
        <h1>Vraj Kothari</h1>
        <p>Software engineering · AI/ML · Full stack</p>
        <a
          className="inline-block mt-4 text-neutral-200 underline"
          href="mailto:vrjkothari22@gmail.com"
        >
          vrjkothari22@gmail.com
        </a>
      </div>
      <ResumeDownloads />
      <section className="resume-education">
        <h2 className="mb-4">Georgia Institute of Technology</h2>
        <p>B.S. Computer Science · Intelligence · Expected December 2026</p>
        <p>M.S. Computer Science · AI · BS/MS Program · Expected December 2027</p>
        <p className="text-neutral-300 mt-3">GPA 3.59 · Dean’s List</p>
      </section>
      <ExperienceList />
      <section className="resume-skills">
        <h2 className="mb-4">Technical skills</h2>
        {Object.entries(skills).map(([name, values]) => (
          <p className="mb-3 text-neutral-300" key={name}>
            <strong className="text-neutral-100">{name}: </strong>
            {values.join(', ')}
          </p>
        ))}
      </section>
    </div>
  );
}

export const meta = () => metadata('/resume');
