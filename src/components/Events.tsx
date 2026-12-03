import React, { useEffect, useRef, useState } from 'react';
import { portfolioEvents, EventPhoto } from '../data/events';
import { useLanguage } from '../i18n/LanguageContext';
import '../assets/styles/Events.css';

function Events() {
  const { t } = useLanguage();
  const base = process.env.PUBLIC_URL || '';
  const [opened, setOpened] = useState<EventPhoto | null>(null);
  // Méthodes déclarées explicitement : certaines versions des types DOM de TypeScript les omettent.
  const viewer = useRef<HTMLDialogElement & { showModal(): void; close(): void }>(null);

  useEffect(() => {
    if (opened && viewer.current && !viewer.current.open) viewer.current.showModal();
  }, [opened]);

  // Dissuade le téléchargement (menu clic droit / appui long, glisser-déposer).
  // Un blocage total est impossible : le navigateur reçoit forcément les fichiers.
  const block = (e: React.SyntheticEvent) => e.preventDefault();

  return (
    <section id="events" className="events-container" aria-labelledby="events-title" onContextMenu={block} onDragStart={block}>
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
                <figure key={video.file} className="ev-video" style={{ maxWidth: video.ratio >= 1 ? 460 : 320 }}>
                  <video style={{ aspectRatio: video.ratio }} controls controlsList="nodownload noremoteplayback" disablePictureInPicture playsInline preload="none" poster={`${base}/videos/${video.poster}`} aria-label={t(video.caption)}>
                    <source src={`${base}/videos/${video.file}`} type="video/mp4" />
                  </video>
                  <figcaption>{t(video.caption)}</figcaption>
                </figure>
              ))}
            </div>
          )}

          {event.photos.length > 0 && <ul className="ev-photos">
            {event.photos.map((photo) => (
              <li key={photo.file}>
                <figure>
                  <button type="button" className="ev-open" onClick={() => setOpened(photo)}>
                    <img src={`${base}/images/events/${photo.file}`} alt={t(photo.caption)} loading="lazy" decoding="async" draggable={false} />
                  </button>
                  <figcaption>{t(photo.caption)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>}
        </article>
      ))}

      {opened && (
        <dialog ref={viewer} className="ev-viewer" aria-label={t(opened.caption)} onClose={() => setOpened(null)} onClick={() => viewer.current?.close()}>
          <button type="button" className="ev-close" aria-label={t({ fr: 'Fermer', en: 'Close', tr: 'Kapat', zh: '关闭', ru: 'Закрыть' })}>×</button>
          <figure>
            <img src={`${base}/images/events/${opened.file}`} alt={t(opened.caption)} draggable={false} />
            <figcaption>{t(opened.caption)}</figcaption>
          </figure>
        </dialog>
      )}
    </section>
  );
}

export default Events;
