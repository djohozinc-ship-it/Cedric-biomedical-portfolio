import React, { useEffect, useState } from 'react';
import './VisitCounter.scss';
import { useLanguage } from '../i18n/LanguageContext';

const VISITOR_API = 'https://visitor.6developer.com/visit';
const FALLBACK_COUNTER_API =
  'https://countapi.mileshilliard.com/api/v1/hit/cedric-biomedical-portfolio-visits';
const PORTFOLIO_DOMAIN = window.location.hostname;

function VisitCounter() {
  const { t, locale } = useLanguage();
  const [visitors, setVisitors] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const registerVisitor = async () => {
      try {
        const response = await fetch(VISITOR_API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            domain: PORTFOLIO_DOMAIN,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            page_path: window.location.pathname,
            page_title: document.title,
            referrer: document.referrer,
          }),
        });

        if (!response.ok) throw new Error('Primary visitor API failed');

        const data = await response.json();
        const totalCount = Number(data.totalCount);

        if (!Number.isFinite(totalCount)) {
          throw new Error('Primary visitor API returned an invalid count');
        }

        if (!cancelled) setVisitors(totalCount);
      } catch {
        // Fallback for when the primary visitor service is unavailable.
        // This counter is a persistent page-visit counter and does not use localStorage.
        try {
          const fallbackResponse = await fetch(FALLBACK_COUNTER_API, {
            method: 'GET',
            cache: 'no-store',
          });

          if (!fallbackResponse.ok) throw new Error('Fallback counter failed');

          const fallbackData = await fallbackResponse.json();
          const fallbackCount = Number(fallbackData.value);

          if (!Number.isFinite(fallbackCount)) {
            throw new Error('Fallback counter returned an invalid count');
          }

          if (!cancelled) setVisitors(fallbackCount);
        } catch {
          if (!cancelled) setVisitors(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    registerVisitor();

    return () => {
      cancelled = true;
    };
  }, []);

  const formattedVisitors = visitors?.toLocaleString(locale) ?? '—';

  return (
    <section
      className="visit-counter"
      aria-label={
        visitors === null
          ? t({ fr: 'Compteur de visiteurs du portfolio', en: 'Portfolio visitor counter', tr: 'Portfolyo ziyaretçi sayacı', zh: '作品集访客计数', ru: 'Счётчик посетителей портфолио' })
          : `${formattedVisitors} ${t({ fr: 'visiteurs du portfolio', en: 'portfolio visitors', tr: 'portfolyo ziyaretçisi', zh: '位作品集访客', ru: 'посетителей портфолио' })}`
      }
    >
      <div className="visit-counter-icon" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="visit-counter-copy">
        <span className="visit-counter-label">{t({ fr: 'VISITEURS DU PORTFOLIO', en: 'PORTFOLIO VISITORS', tr: 'PORTFOLYO ZİYARETÇİLERİ', zh: '作品集访客', ru: 'ПОСЕТИТЕЛИ ПОРТФОЛИО' })}</span>

        <strong aria-live="polite">{loading ? '…' : formattedVisitors}</strong>

        <span className="visit-counter-description">
          {t({ fr: 'visiteurs enregistrés depuis toutes les plateformes', en: 'visitors recorded from all platforms', tr: 'tüm platformlardan kaydedilen ziyaretçiler', zh: '来自所有平台的已记录访客', ru: 'посетителей, зарегистрированных на всех платформах' })}
        </span>
      </div>

      <span className="visit-counter-status" aria-hidden="true" />
    </section>
  );
}

export default VisitCounter;
