import { TypewriterText } from '~/components/InteractiveText';
import { ScrollReveal } from '~/components/ParallaxElement';
import { personalPhotos } from '~/data/personal';
import { metadata } from '~/lib/seo';

export default function Personal() {
  const hobbies = [
    {
      title: 'Rock Climbing',
      emoji: '🧗',
      description:
        'I enjoy indoor and outdoor climbing, from bouldering to top rope. I’ve also been involved with GT Climbing Club.',
      highlights: [
        'Regular member of GT Climbing Club',
        'Indoor bouldering and top rope',
        'Outdoor climbing adventures',
        'Building strength and problem-solving skills',
      ],
    },
    {
      title: 'Weightlifting',
      emoji: '💪',
      description:
        'Weightlifting is part of my routine outside of coding. I focus on compound movements, progressive overload, and staying consistent.',
      highlights: [
        'Regular gym sessions',
        'Focus on compound movements',
        'Progressive overload training',
        'Building consistency and discipline',
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4 text-slate-100">Personal Life</h1>
        <p className="text-xl text-slate-400">
          <TypewriterText
            text="Climbing, lifting, and making time for things away from a screen."
            speed={35}
          />
        </p>
      </div>

      {/* Hobbies Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {hobbies.map((hobby, index) => (
          <ScrollReveal
            key={index}
            className="bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-500/50 transition-all"
          >
            {/* Header */}
            <div className="p-8 text-center">
              <div className="text-6xl mb-4">{hobby.emoji}</div>
              <h2 className="text-3xl font-bold text-white">{hobby.title}</h2>
            </div>

            {/* Content */}
            <div className="p-8">
              <p className="text-slate-300 leading-relaxed mb-6">{hobby.description}</p>

              {/* Highlights */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-cyan-400 mb-3">Highlights:</h3>
                <ul className="space-y-2">
                  {hobby.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300">
                      <span className="text-emerald-400 mt-1">→</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {personalPhotos.length > 0 && (
        <section aria-label="Personal photos" className="grid sm:grid-cols-2 gap-6 mb-12">
          {personalPhotos.map((photo) => (
            <figure className="surface overflow-hidden" key={photo.src}>
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              {photo.caption && (
                <figcaption className="p-4 text-slate-300">{photo.caption}</figcaption>
              )}
            </figure>
          ))}
        </section>
      )}
      {/* Other Interests */}
      <ScrollReveal className="rounded-2xl p-8 md:p-12">
        <h2 className="text-3xl font-bold text-white mb-6">Other Interests & Activities</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <ScrollReveal className="bg-slate-800 rounded-lg p-6">
            <div className="text-4xl mb-3">🚁</div>
            <h3 className="text-xl font-bold text-white mb-2">Drones & Flight</h3>
            <p className="text-white/90">
              Member of Drones and Experimental Flight Club, building and flying drones
            </p>
          </ScrollReveal>
          <ScrollReveal className="bg-slate-800 rounded-lg p-6" delay={100}>
            <div className="text-4xl mb-3">🎭</div>
            <h3 className="text-xl font-bold text-white mb-2">Theater Tech</h3>
            <p className="text-white/90">
              Contributing to DramaTech@GT productions through technical theater work
            </p>
          </ScrollReveal>
          <ScrollReveal className="bg-slate-800 rounded-lg p-6" delay={200}>
            <div className="text-4xl mb-3">🎓</div>
            <h3 className="text-xl font-bold text-white mb-2">VIP Research</h3>
            <p className="text-white/90">
              Contributed to automotive LiDAR systems through Vertically Integrated Projects
            </p>
          </ScrollReveal>
        </div>
      </ScrollReveal>
    </div>
  );
}

export const meta = () => metadata('/personal');
