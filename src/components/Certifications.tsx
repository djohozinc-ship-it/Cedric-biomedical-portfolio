import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare, faChevronLeft, faChevronRight, faMagnifyingGlassPlus, faXmark } from '@fortawesome/free-solid-svg-icons';
import { Certification, certificationGroups } from '../data/certifications';
import { Tr, useLanguage } from '../i18n/LanguageContext';
import '../assets/styles/Certifications.css';

const srcOf = (item: Certification) => `${process.env.PUBLIC_URL || ''}/images/certifications/${item.image}`;
const ALL = 'all';

const certificateTitles: Record<string, Tr> = {
  'aavico-test-mesure': { fr: 'Équipement d’essai et de mesure', en: 'Testing and measurement equipment', tr: 'Test ve ölçüm ekipmanları', zh: '测试与测量设备', ru: 'Испытательное и измерительное оборудование' },
  'cefore': { fr: 'Formation en électronique et électrotechnique', en: 'Electronics and electrical engineering training', tr: 'Elektronik ve elektroteknik eğitimi', zh: '电子与电气技术培训', ru: 'Обучение электронике и электротехнике' },
  'force-n': { fr: 'Intelligence artificielle pour tous', en: 'Artificial intelligence for everyone', tr: 'Herkes için yapay zekâ', zh: '人人都能学的人工智能', ru: 'Искусственный интеллект для всех' },
  'openlearn': { fr: 'Introduction à l’électronique', en: 'An introduction to electronics', tr: 'Elektroniğe giriş', zh: '电子学入门', ru: 'Введение в электронику' },
  'prompt': { fr: 'Ingénierie des prompts', en: 'Prompt engineering', tr: 'İstem mühendisliği', zh: '提示工程', ru: 'Промпт-инжиниринг' },
  'dataviz': { fr: 'Visualisez vos données', en: 'Visualize your data', tr: 'Verilerinizi görselleştirin', zh: '数据可视化', ru: 'Визуализация данных' },
};
const certificateTitle = (item: Certification, translate: (value: Tr) => string) =>
  translate(certificateTitles[item.id] ?? { fr: item.title });


// Chiffres du bandeau : calculés depuis les données, jamais écrits à la main.
// L'année ne compte que si le document en porte une (les certificats Anthropic n'en ont pas).
const allItems = certificationGroups.flatMap((group) => group.items);
const years = allItems.map((item) => item.year).filter((year): year is number => typeof year === 'number');
const firstYear = Math.min(...years);
const lastYear = Math.max(...years);

const labels = {
  title: { fr: 'Certifications', en: 'Certifications', tr: 'Sertifikalar', zh: '证书', ru: 'Сертификаты' } as Tr,
  certificates: { fr: 'Documents', en: 'Documents', tr: 'Belge', zh: '文件', ru: 'Документы' } as Tr,
  categories: { fr: 'Catégories', en: 'Categories', tr: 'Kategori', zh: '类别', ru: 'Категории' } as Tr,
  period: { fr: 'Période', en: 'Period', tr: 'Dönem', zh: '时间跨度', ru: 'Период' } as Tr,
  all: { fr: 'Tous', en: 'All', tr: 'Tümü', zh: '全部', ru: 'Все' } as Tr,
  filter: { fr: 'Filtrer les certificats par catégorie', en: 'Filter certificates by category', tr: 'Sertifikaları kategoriye göre filtrele', zh: '按类别筛选证书', ru: 'Фильтр сертификатов по категории' } as Tr,
  view: { fr: 'Agrandir le document', en: 'Enlarge the document', tr: 'Belgeyi büyüt', zh: '放大证书', ru: 'Увеличить документ' } as Tr,
  viewer: { fr: 'Visionneuse de certificats', en: 'Certificate viewer', tr: 'Sertifika görüntüleyici', zh: '证书查看器', ru: 'Просмотр сертификатов' } as Tr,
  close: { fr: 'Fermer', en: 'Close', tr: 'Kapat', zh: '关闭', ru: 'Закрыть' } as Tr,
  previous: { fr: 'Document précédent', en: 'Previous document', tr: 'Önceki belge', zh: '上一份', ru: 'Предыдущий документ' } as Tr,
  next: { fr: 'Document suivant', en: 'Next document', tr: 'Sonraki belge', zh: '下一份', ru: 'Следующий документ' } as Tr,
  original: { fr: 'Ouvrir l’image dans un nouvel onglet', en: 'Open the image in a new tab', tr: 'Görseli yeni sekmede aç', zh: '在新标签页中打开图片', ru: 'Открыть изображение в новой вкладке' } as Tr,
};

/* ---------- Carte : apparaît en douceur quand elle entre à l’écran ---------- */

function CertCard({ item, order, onOpen }: { item: Certification; order: number; onOpen: () => void }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLLIElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const className = `cert-card${item.featured ? ' cert-card--featured' : ''}${visible ? ' is-visible' : ''}`;

  return (
    <li ref={ref} className={className} style={{ '--cert-delay': `${(order % 3) * 80}ms` } as React.CSSProperties}>
      {item.image && (
        <button type="button" className="cert-preview" onClick={onOpen} aria-label={`${t(labels.view)} : ${item.title}`}>
          <img src={srcOf(item)} alt="" loading="lazy" decoding="async" />
          {item.year && <span className="cert-year">{item.year}</span>}
          <span className="cert-zoom" aria-hidden="true"><FontAwesomeIcon icon={faMagnifyingGlassPlus} /></span>
        </button>
      )}
      <div className="cert-body">
        <p className="cert-kind">{t(item.kind)}</p>
        <h4>{certificateTitle(item, t)}</h4>
        <p className="cert-issuer">{item.issuer}</p>
        {item.date && <p className="cert-meta">{t(item.date)}</p>}
        {item.details && <p className="cert-details">{t(item.details)}</p>}
      </div>
    </li>
  );
}

/* ---------- Visionneuse plein écran ---------- */

type ViewerProps = { items: Certification[]; index: number; onClose: () => void; onChange: (index: number) => void };

function CertViewer({ items, index, onClose, onChange }: ViewerProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const item = items[index];
  const total = items.length;

  const go = useCallback((step: number) => onChange((index + step + total) % total), [index, total, onChange]);

  // Clavier : Échap, flèches, et piège à focus (Tab reste dans la fenêtre).
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { onClose(); return; }
      if (event.key === 'ArrowRight') { go(1); return; }
      if (event.key === 'ArrowLeft') { go(-1); return; }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]'));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [go, onClose]);

  // Bloque le défilement derrière, et rend le focus à la carte d’origine à la fermeture.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  // Précharge les documents voisins pour que le passage soit instantané.
  useEffect(() => {
    [index - 1, index + 1].forEach((i) => {
      const neighbour = items[(i + total) % total];
      if (neighbour) new Image().src = srcOf(neighbour);
    });
  }, [index, items, total]);

  const onTouchStart = (event: React.TouchEvent) => { touchStartX.current = event.touches[0].clientX; };
  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
  };

  return createPortal(
    <div
      ref={dialogRef}
      className="cert-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={t(labels.viewer)}
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="cert-viewer-top" onClick={(event) => event.stopPropagation()}>
        <span className="cert-viewer-count" aria-live="polite">{index + 1} / {total}</span>
        <div className="cert-viewer-actions">
          <a className="cert-viewer-btn" href={srcOf(item)} target="_blank" rel="noopener noreferrer" aria-label={t(labels.original)} title={t(labels.original)}>
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
          </a>
          <button ref={closeRef} type="button" className="cert-viewer-btn" onClick={onClose} aria-label={t(labels.close)}>
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
      </div>

      {total > 1 && (
        <button type="button" className="cert-viewer-btn cert-prev" onClick={(event) => { event.stopPropagation(); go(-1); }} aria-label={t(labels.previous)}>
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
      )}

      <figure className="cert-viewer-stage" onClick={(event) => event.stopPropagation()}>
        <img key={item.id} src={srcOf(item)} alt={`${certificateTitle(item, t)} — ${item.issuer}`} />
        <figcaption>
          <span className="cert-viewer-kind">{t(item.kind)}</span>
          <span className="cert-viewer-title">{certificateTitle(item, t)}</span>
          <span className="cert-viewer-sub">{item.issuer}{item.date ? ` · ${t(item.date)}` : ''}</span>
        </figcaption>
      </figure>

      {total > 1 && (
        <button type="button" className="cert-viewer-btn cert-next" onClick={(event) => { event.stopPropagation(); go(1); }} aria-label={t(labels.next)}>
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      )}
    </div>,
    document.body
  );
}

/* ---------- Section ---------- */

function Certifications() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<string>(ALL);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const groups = useMemo(() => (filter === ALL ? certificationGroups : certificationGroups.filter((group) => group.id === filter)), [filter]);
  // La visionneuse parcourt les documents dans l’ordre où ils sont affichés (filtre compris).
  const viewable = useMemo(() => groups.flatMap((group) => group.items).filter((item) => item.image), [groups]);
  const closeViewer = useCallback(() => setOpenIndex(null), []);

  let order = 0;

  return (
    <section id="certifications" className="certifications-container" aria-labelledby="certifications-title">
      <h1 id="certifications-title" aria-level={2}>{t(labels.title)}</h1>

      <dl className="cert-stats">
        <div><dt>{t(labels.certificates)}</dt><dd>{allItems.length}</dd></div>
        <div><dt>{t(labels.categories)}</dt><dd>{certificationGroups.length}</dd></div>
        <div><dt>{t(labels.period)}</dt><dd>{firstYear === lastYear ? firstYear : `${firstYear} – ${lastYear}`}</dd></div>
      </dl>

      <div className="cert-filters" role="group" aria-label={t(labels.filter)}>
        <button type="button" className="cert-chip" aria-pressed={filter === ALL} onClick={() => setFilter(ALL)}>
          {t(labels.all)}<span className="cert-chip-count">{allItems.length}</span>
        </button>
        {certificationGroups.map((group) => (
          <button key={group.id} type="button" className="cert-chip" aria-pressed={filter === group.id} onClick={() => setFilter(group.id)}>
            {t(group.label)}<span className="cert-chip-count">{group.items.length}</span>
          </button>
        ))}
      </div>

      {groups.map((group) => (
        <div key={group.id} className="cert-group">
          <h3>{t(group.label)}</h3>
          <ul className="cert-grid">
            {group.items.map((item) => {
              const viewIndex = viewable.findIndex((entry) => entry.id === item.id);
              return <CertCard key={item.id} item={item} order={order++} onOpen={() => setOpenIndex(viewIndex)} />;
            })}
          </ul>
        </div>
      ))}

      {openIndex !== null && openIndex >= 0 && (
        <CertViewer items={viewable} index={openIndex} onClose={closeViewer} onChange={setOpenIndex} />
      )}
    </section>
  );
}

export default Certifications;
