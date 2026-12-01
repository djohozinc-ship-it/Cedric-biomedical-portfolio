import React from 'react';
import { portfolioEvents } from '../data/events';
import { useLanguage } from '../i18n/LanguageContext';
import '../assets/styles/Events.css';

function Events() {
  const { t } = useLanguage();
  const base = process.env.PUBLIC_URL || '';

  return (
    <section id="events" className="events-container" aria-labelledby="events-title">
      <h1 id="events-title" aria-level={2}>{t({ fr: 'Événements', en: 'Events', tr: 'Etkinlikler', zh: '活动', ru: 'События' })}</h1>

      {portfolioEvents.map((event) => (
        <article key={event.id} className="ev-item">
          <header>
            <p className="ev-date">{t(event.date)}</p>
            <h3>{t(event.title)}</h3>
            <p className="ev-text">{t(event.description)}</p>
          </header>

          {event.videos && (
            <div className="ev-videos">
              {event.videos.map((video) => (
                <figure key={video.file} className="ev-video">
                  <video controls playsInline preload="none" poster={`${base}/videos/${video.poster}`} aria-label={t(video.caption)}>
                    <source src={`${base}/videos/${video.file}`} type="video/mp4" />
                  </video>
                  <figcaption>{t(video.caption)}</figcaption>
                </figure>
              ))}
            </div>
          )}

          <ul className="ev-photos">
            {event.photos.map((photo) => (
              <li key={photo.file}>
                <figure>
                  <a href={`${base}/images/events/${photo.file}`} target="_blank" rel="noopener noreferrer">
                    <img src={`${base}/images/events/${photo.file}`} alt={t(photo.caption)} loading="lazy" decoding="async" />
                  </a>
                  <figcaption>{t(photo.caption)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

export default Events;
