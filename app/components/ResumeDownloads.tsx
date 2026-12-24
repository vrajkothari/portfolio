import { resumeVariants, type ResumeVariant } from '~/data/resumes';
export default function ResumeDownloads({
  variants = resumeVariants,
}: {
  variants?: ResumeVariant[];
}) {
  return (
    <section className="resume-downloads" aria-label="PDF resume">
      {variants.map((v) => (
        <article key={v.id} className="resume-download">
          <div className="resume-download-copy">
            <h2 className="text-xl mb-3">{v.title}</h2>
            <p className="text-neutral-300 mb-4">{v.description}</p>
            <p className="text-sm text-neutral-400 mb-4">PDF · 1 page</p>
          </div>
          {v.approved && v.publicUrl && /^\/resumes\/[a-zA-Z0-9_-]+\.pdf$/.test(v.publicUrl) ? (
            <div className="flex flex-wrap gap-3">
              <a
                className="button-secondary"
                href={v.publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${v.title} PDF`}
              >
                View Resume
              </a>
              <a
                className="button-primary"
                href={v.publicUrl}
                download="Vraj_Kothari_Resume.pdf"
                aria-label={`Download ${v.title} PDF`}
              >
                Download PDF
              </a>
            </div>
          ) : null}
        </article>
      ))}
    </section>
  );
}
