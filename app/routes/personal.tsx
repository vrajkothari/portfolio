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
    <div className="page-container personal-page">
      <header className="section-heading">
        <p className="eyebrow">Away from the screen</p>
        <h1>Personal Life</h1>
        <p>Climbing, lifting, and making time for things away from a screen.</p>
      </header>
      <div className="personal-essays">
        {hobbies.map((hobby) => (
          <section className="personal-essay" key={hobby.title}>
            <h2>{hobby.title}</h2>
            <div>
              <p>{hobby.description}</p>
              <ul>
                {hobby.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
      {personalPhotos.length > 0 && (
        <section aria-label="Personal photos" className="personal-photos">
          {personalPhotos.map((photo) => (
            <figure key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>
          ))}
        </section>
      )}
      <section className="personal-interests">
        <h2>Other interests</h2>
        <div>
          {[
            [
              'Drones & Flight',
              'Member of Drones and Experimental Flight Club, building and flying drones.',
            ],
            [
              'Theater Tech',
              'Contributing to DramaTech@GT productions through technical theater work.',
            ],
            [
              'VIP Research',
              'Contributed to automotive LiDAR systems through Vertically Integrated Projects.',
            ],
          ].map(([name, text]) => (
            <section key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
export const meta = () => metadata('/personal');
