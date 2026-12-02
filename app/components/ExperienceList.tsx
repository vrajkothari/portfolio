import { experiences } from '~/data/portfolio';
export default function ExperienceList() {
  return (
    <div className="experience-list">
      {experiences.map((exp) => (
        <article key={exp.company} className="experience-entry">
          <div className="experience-heading">
            <div>
              <h2 className="text-2xl mb-2">{exp.company}</h2>
              <p className="text-neutral-200 font-medium">{exp.role}</p>
            </div>
            <p className="text-neutral-300 text-sm">{exp.period}</p>
          </div>
          <div className="experience-teams">
            {exp.teams.map((team) => (
              <section key={team.name} className="team-entry">
                <h3 className="text-lg font-semibold">{team.name}</h3>
                {team.period && <p className="text-sm text-neutral-400 mt-1">{team.period}</p>}
                <ul className="list-disc pl-5 my-4 space-y-2 text-neutral-300">
                  {team.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="technology-list">
                  {team.tech.map((t) => (
                    <span className="technology" key={t}>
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
