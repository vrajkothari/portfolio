import { experiences } from '~/data/portfolio';
export default function ExperienceList() {
  return (
    <div className="space-y-8">
      {experiences.map((exp) => (
        <article key={exp.company} className="surface p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between gap-3 mb-6">
            <div>
              <h2 className="text-2xl mb-2">{exp.company}</h2>
              <p className="text-cyan-300 font-medium">{exp.role}</p>
            </div>
            <p className="text-slate-300 text-sm">{exp.period}</p>
          </div>
          <div className="space-y-6">
            {exp.teams.map((team) => (
              <section key={team.name} className="border-l-2 border-teal-700 pl-5">
                <h3 className="text-lg font-semibold">{team.name}</h3>
                {team.period && <p className="text-sm text-slate-400 mt-1">{team.period}</p>}
                <ul className="list-disc pl-5 my-4 space-y-2 text-slate-300">
                  {team.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {team.tech.map((t) => (
                    <span className="badge" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
