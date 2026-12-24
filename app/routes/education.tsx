import { metadata } from '~/lib/seo';

export default function Education() {
  const education = [
    {
      degree: 'Master of Science in Computer Science',
      concentration: 'Concentration in Artificial Intelligence',
      school: 'Georgia Institute of Technology',
      location: 'Atlanta, GA',
      period: 'Expected December 2027',
      gpa: 'BS/MS Program',
      description:
        "Continuing advanced studies in AI through Georgia Tech's accelerated BS/MS program, focusing on cutting-edge machine learning and artificial intelligence research.",
      achievements: ['BS/MS Accelerated Program', 'AI Specialization Track'],
    },
    {
      degree: 'Bachelor of Science in Computer Science',
      concentration: 'Concentration in Intelligence',
      school: 'Georgia Institute of Technology',
      location: 'Atlanta, GA',
      period: 'December 2026',
      gpa: '3.60',
      description:
        "Pursuing a comprehensive Computer Science education with a focus on Intelligence systems. Active member of Dean's List, demonstrating consistent academic excellence.",
      courses: [
        'Advanced Algorithms',
        'Data Structures',
        'Artificial Intelligence',
        'Machine Learning',
        'Computer Organization',
        'Computer Vision',
        'Game AI',
        'Knowledge-Based AI',
        'Robotics',
        'UI/UX',
        'Linear Algebra',
      ],
      achievements: [
        "Dean's List",
        'Highest Honors',
        'GPA: 3.60',
        'Member of VIP (Vertically Integrated Projects)',
        'GT Climbing Club Member',
        'Drones and Experimental Flight Club',
        'DramaTech@GT Member',
      ],
    },
  ];

  return (
    <div className="page-container education-page">
      <header className="section-heading">
        <p className="eyebrow">Georgia Institute of Technology</p>
        <h1>Education</h1>
        <p>Computer Science, from foundations to artificial intelligence.</p>
      </header>
      <div className="academic-list">
        {education.map((edu) => (
          <article className="academic-entry" key={edu.degree}>
            <div className="academic-meta">
              <p className="meta-text">{edu.period}</p>
              <p>{edu.location}</p>
            </div>
            <div>
              <h2>{edu.degree}</h2>
              <p className="degree-focus">{edu.concentration}</p>
              <p className="muted">{edu.school}</p>
              <p className="academic-description">{edu.description}</p>
              {edu.courses && (
                <section className="coursework">
                  <h3>Selected coursework</h3>
                  <p>{edu.courses.join(' · ')}</p>
                </section>
              )}
              <section className="academic-activities">
                <h3>Recognition & activities</h3>
                <ul>
                  {edu.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
          </article>
        ))}
      </div>
      <section className="editorial-note">
        <h2>Learning through building.</h2>
        <p>
          Hands-on projects, VIP research, and industry internships connect my coursework with
          practical engineering. At Georgia Tech, that includes work on automotive LiDAR systems
          through Vertically Integrated Projects.
        </p>
        <a className="text-link" href="/projects">
          Explore the work
        </a>
      </section>
    </div>
  );
}
export const meta = () => metadata('/education');
