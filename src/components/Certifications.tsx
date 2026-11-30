import React from 'react';
import { certificationGroups } from '../data/certifications';
import { useLanguage } from '../i18n/LanguageContext';
import '../assets/styles/Certifications.css';

function Certifications() {
  const { t } = useLanguage();
  const base = `${process.env.PUBLIC_URL || ''}/images/certifications/`;

  return (
    <section id="certifications" className="certifications-container" aria-labelledby="certifications-title">
      <h1 id="certifications-title" aria-level={2}>
        {t({ fr: 'Certifications', en: 'Certifications', tr: 'Sertifikalar', zh: '证书', ru: 'Сертификаты' })}
      </h1>

      {certificationGroups.map((group) => (
        <div key={group.id} className="cert-group">
          <h3>{t(group.label)}</h3>
          <ul className="cert-grid">
            {group.items.map((item) => (
              <li key={item.id} className="cert-card">
                {item.image && (
                  <a
                    className="cert-preview"
                    href={base + item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t({ fr: 'Voir le document', en: 'View the document', tr: 'Belgeyi görüntüle', zh: '查看证书', ru: 'Открыть документ' })} : ${item.title}`}
                  >
                    <img src={base + item.image} alt="" loading="lazy" />
                  </a>
                )}
                <div className="cert-body">
                  <h4>{item.title}</h4>
                  <p className="cert-issuer">{item.issuer}</p>
                  <p className="cert-meta">{t(item.kind)}{item.date ? ` · ${t(item.date)}` : ''}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default Certifications;
