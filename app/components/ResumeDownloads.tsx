import { resumeVariants, type ResumeVariant } from '~/data/resumes';
export default function ResumeDownloads({
  variants = resumeVariants,
}: {
  variants?: ResumeVariant[];
}) {
  return (
    <section className="grid md:grid-cols-2 gap-5 mb-10" aria-label="PDF resumes">
      {variants.map((v) => (
        <article key={v.id} className="surface p-6">
          <p className="eyebrow">{v.primary ? 'Primary' : 'Alternative'}</p>
          <h2 className="text-xl mb-3">{v.title}</h2>
          <p className="text-slate-300 mb-4">{v.description}</p>
          <p className="text-sm text-slate-400 mb-4">PDF · 1 page</p>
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
                download={
                  v.id === 'bsms'
                    ? 'Vraj_Kothari_BSMS_Resume.pdf'
                    : 'Vraj_Kothari_New_Grad_Resume.pdf'
                }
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
