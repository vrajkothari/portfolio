import FloatingCard from '~/components/FloatingCard';
import { TypewriterText } from '~/components/InteractiveText';
import { ScrollReveal } from '~/components/ParallaxElement';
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
      period: 'Expected December 2026',
      gpa: '3.59',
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
        'GPA: 3.59',
        'Member of VIP (Vertically Integrated Projects)',
        'GT Climbing Club Member',
        'Drones and Experimental Flight Club',
        'DramaTech@GT Member',
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4 text-slate-100">Education</h1>
        <p className="text-xl text-slate-300">
          <TypewriterText text="My academic journey at Georgia Tech" speed={35} />
        </p>
      </div>

      {/* Education Timeline */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-slate-100">Academic Background</h2>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <ScrollReveal
              key={index}
              className="bg-slate-900 rounded-2xl p-8 border-l-4 border-teal-600 transition-"
            >
              <FloatingCard className="block">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-100 mb-2">{edu.degree}</h3>
                    <div className="text-lg font-semibold text-cyan-300 mb-1">
                      {edu.concentration}
                    </div>
                    <div className="text-lg font-semibold text-slate-200 mb-1">{edu.school}</div>
                    <div className="text-slate-300">{edu.location}</div>
                  </div>
                  <div className="mt-4 md:mt-0 text-left md:text-right">
                    <div className="inline-block px-4 py-2 bg-slate-800 text-cyan-300 rounded-full font-semibold mb-2">
                      {edu.period}
                    </div>
                    <div className="text-slate-300 font-medium">
                      {edu.gpa.includes('GPA') || edu.gpa.includes('Program')
                        ? edu.gpa
                        : `GPA: ${edu.gpa}`}
                    </div>
                  </div>
                </div>

                <p className="text-slate-300 mb-4 leading-relaxed">{edu.description}</p>

                {/* Courses */}
                {edu.courses && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-slate-200 mb-2">Relevant Coursework:</h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.courses.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 bg-slate-800 text-slate-200 rounded-full text-sm"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Achievements */}
                <div>
                  <h4 className="font-semibold text-slate-200 mb-2">Achievements & Activities:</h4>
                  <ul className="space-y-1">
                    {edu.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-300">
                        <span className="text-cyan-300 mt-1">✓</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FloatingCard>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Skills & Learning */}
      <ScrollReveal className="rounded-2xl p-8 md:p-12 text-white">
        <FloatingCard className="block">
          <h2 className="text-3xl font-bold mb-6">Continuous Learning</h2>
          <p className="text-lg opacity-90 mb-6">
            Beyond formal education, I'm constantly expanding my knowledge through hands-on
            projects, VIP research, and practical internship experiences. My involvement in
            Vertically Integrated Projects at Georgia Tech allows me to work on real-world problems
            like automotive LiDAR systems while building a strong foundation in AI and ML.
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              'VIP Research',
              'Hackathons',
              'Industry Internships',
              'Open Source',
              'Tech Communities',
              'Project-Based Learning',
            ].map((platform) => (
              <span key={platform} className="px-4 py-2 bg-slate-800 rounded-lg font-medium">
                {platform}
              </span>
            ))}
          </div>
        </FloatingCard>
      </ScrollReveal>
    </div>
  );
}

export const meta = () => metadata('/education');
