import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import '../assets/styles/Reviews.scss';
import { useLanguage } from '../i18n/LanguageContext';
import { reviews } from '../data/reviews';

const tr = {
  title: { fr: 'Avis des visiteurs', en: 'Visitor reviews', tr: 'Ziyaretçi yorumları', zh: '访客评价', ru: 'Отзывы посетителей' },
  intro: {
    fr: 'Vous avez regardé mon travail ? Donnez-moi une note et dites-moi ce que vous en pensez.',
    en: 'Have you looked at my work? Rate it and tell me what you think. ',
    tr: 'Çalışmalarıma göz attınız mı? Puan verin ve ne düşündüğünüzü yazın.',
    zh: '看过我的作品了吗？请打分并告诉我您的想法。',
    ru: 'Посмотрели мои работы? Поставьте оценку и напишите, что думаете.',
  },
  yourRating: { fr: 'Votre note', en: 'Your rating', tr: 'Puanınız', zh: '您的评分', ru: 'Ваша оценка' },
  name: { fr: 'Votre prénom ou pseudo ', en: 'Your first name or nickname ', tr: 'Adınız veya takma adınız', zh: '您的名字或昵称', ru: 'Ваше имя или псевдоним' },
  email: { fr: 'Votre e-mail ', en: 'Your email ', tr: 'E-postanız', zh: '您的邮箱', ru: 'Ваш e-mail' },
  comment: { fr: 'Votre avis', en: 'Your review', tr: 'Yorumunuz', zh: '您的评价', ru: 'Ваш отзыв' },
  send: { fr: 'Envoyer mon avis', en: 'Send my review', tr: 'Yorumumu gönder', zh: '发送我的评价', ru: 'Отправить отзыв' },
  sending: { fr: 'Envoi…', en: 'Sending…', tr: 'Gönderiliyor…', zh: '发送中…', ru: 'Отправка…' },
  needRating: { fr: 'Choisissez une note de 1 à 5 étoiles.', en: 'Choose a rating from 1 to 5 stars.', tr: '1 ile 5 yıldız arasında bir puan seçin.', zh: '请选择1至5星的评分。', ru: 'Выберите оценку от 1 до 5 звёзд.' },
  needComment: { fr: 'Écrivez un court commentaire.', en: 'Please write a short comment.', tr: 'Lütfen kısa bir yorum yazın.', zh: '请写一条简短的评论。', ru: 'Напишите короткий комментарий.' },
  wait: { fr: 'Merci de patienter quelques secondes avant d’envoyer.', en: 'Please wait a few seconds before sending.', tr: 'Lütfen göndermeden önce birkaç saniye bekleyin.', zh: '请稍等几秒后再发送。', ru: 'Пожалуйста, подождите несколько секунд перед отправкой.' },
  ok: { fr: 'Merci ! Votre avis a bien été envoyé. Il sera publié après relecture.', en: 'Thank you! Your review was sent. It will be published after review.', tr: 'Teşekkürler! Yorumunuz gönderildi. İncelendikten sonra yayınlanacak.', zh: '谢谢！您的评价已发送，审核后将发布。', ru: 'Спасибо! Ваш отзыв отправлен. Он будет опубликован после проверки.' },
  fail: { fr: 'Une erreur est survenue. L’avis n’a pas pu être envoyé.', en: 'Something went wrong. The review could not be sent.', tr: 'Bir hata oluştu. Yorum gönderilemedi.', zh: '出错了，评价未能发送。', ru: 'Произошла ошибка. Отзыв не отправлен.' },
  empty: { fr: 'Aucun avis publié pour le moment. Soyez le premier à donner le vôtre !', en: 'No published reviews yet. Be the first to leave one!', tr: 'Henüz yayınlanmış yorum yok. İlk yorumu siz yapın!', zh: '暂无已发布的评价，欢迎做第一个评价的人！', ru: 'Пока нет опубликованных отзывов. Станьте первым!' },
  average: { fr: 'Note moyenne', en: 'Average rating', tr: 'Ortalama puan', zh: '平均评分', ru: 'Средняя оценка' },
  count: { fr: 'avis', en: 'reviews', tr: 'yorum', zh: '条评价', ru: 'отзывов' },
  showMore: { fr: 'Voir plus d’avis', en: 'See more reviews', tr: 'Daha fazla yorum gör', zh: '查看更多评价', ru: 'Показать больше отзывов' },
  showLess: { fr: 'Voir moins', en: 'Show less', tr: 'Daha az göster', zh: '收起', ru: 'Показать меньше' },
  star: { fr: 'étoile(s) sur 5', en: 'out of 5 stars', tr: '5 üzerinden yıldız', zh: '星（满分5星）', ru: 'из 5 звёзд' },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Stars({ value }: { value: number }) {
  return (
    <span className="rv-stars" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= Math.round(value) ? 'on' : ''}>★</span>
      ))}
    </span>
  );
}

// Avatar façon Google Play : initiale du prénom sur un fond de couleur stable pour un même nom.
const AVATAR_COLORS = ['#1a73e8', '#0b8043', '#c5221f', '#8e24aa', '#e8710a', '#00796b', '#5f6368', '#3949ab'];

function initialOf(name: string): string {
  const first = Array.from(name.trim().replace(/^[^\p{L}\p{N}]+/u, ''))[0];
  return first ? first.toLocaleUpperCase() : '?';
}

function avatarColor(name: string): string {
  let hash = 0;
  for (const ch of name.trim().toLowerCase()) hash = (hash * 31 + ch.codePointAt(0)!) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

function Reviews() {
  const { t } = useLanguage();
  const form = useRef<HTMLFormElement>(null);
  const openedAt = useRef(Date.now());
  const lastSentAt = useRef(0);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('');
  const [ok, setOk] = useState(false);
  const [sending, setSending] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const average = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current || sending) return;
    if (new FormData(form.current).get('website')) return;
    const now = Date.now();
    if (now - openedAt.current < 3000 || now - lastSentAt.current < 30000) { setOk(false); setStatus(t(tr.wait)); return; }
    if (rating < 1) { setOk(false); setStatus(t(tr.needRating)); return; }
    if (comment.trim().length < 3) { setOk(false); setStatus(t(tr.needComment)); return; }

    const cleanName = name.trim() || 'Anonyme';
    const cleanEmail = EMAIL_RE.test(email.trim()) ? email.trim() : 'anonyme@avis.invalid';
    setSending(true);
    setStatus('');
    try {
      await emailjs.send(
        'service_rulvpmk',
        'template_3wagmzk',
        {
          name: `[AVIS] ${cleanName}`,
          email: cleanEmail,
          message: `NOUVEL AVIS DE VISITEUR\nNote : ${rating}/5\nNom : ${cleanName}\n\n${comment.trim()}`,
        },
        { publicKey: '-Y-o-mn_TDpvIYzzm' }
      );
      lastSentAt.current = Date.now();
      setOk(true);
      setStatus(t(tr.ok));
      setRating(0); setName(''); setEmail(''); setComment('');
    } catch (error) {
      console.error('Erreur EmailJS (avis) :', error);
      setOk(false);
      setStatus(t(tr.fail));
    } finally {
      setSending(false);
    }
  };

  const shown = hover || rating;

  return (
    <div id="reviews">
      <div className="items-container">
        <div className="rv-wrapper">
          <h1 aria-level={2}>{t(tr.title)}</h1>
          <p className="rv-intro">{t(tr.intro)}</p>

          {reviews.length > 0 ? (
            <>
              <p className="rv-summary">
                <Stars value={average} />
                <strong>{average.toFixed(1)}</strong> / 5 · {reviews.length} {t(tr.count)}
              </p>
              <ul className="rv-list">
                {(showAllReviews ? reviews : reviews.slice(0, 3)).map((r) => (
                  <li key={r.id} className="rv-item">
                    <span className="rv-avatar" style={{ background: avatarColor(r.name) }} aria-hidden="true">{initialOf(r.name)}</span>
                    <div className="rv-content">
                      <strong className="rv-name">{r.name}</strong>
                      <div className="rv-meta">
                        <Stars value={r.rating} />
                        <span className="rv-sr">{r.rating} {t(tr.star)}</span>
                        <span className="rv-date">{t(r.date)}</span>
                      </div>
                      <p>{r.comment}</p>
                    </div>
                  </li>
                ))}
              </ul>
              {reviews.length > 3 && (
                <button
                  type="button"
                  className="rv-toggle"
                  aria-expanded={showAllReviews}
                  onClick={() => setShowAllReviews((current) => !current)}
                >
                  {showAllReviews ? t(tr.showLess) : t(tr.showMore)}
                </button>
              )}
            </>
          ) : (
            <p className="rv-empty">{t(tr.empty)}</p>
          )}

          <form ref={form} className="rv-form" onSubmit={submit} noValidate>
            <fieldset className="rv-rating">
              <legend>{t(tr.yourRating)}</legend>
              <div className="rv-picker" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <label key={n} className={n <= shown ? 'on' : ''} onMouseEnter={() => setHover(n)}>
                    <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} />
                    <span aria-hidden="true">★</span>
                    <span className="rv-sr">{n} / 5</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="rv-row">
              <label>
                <span>{t(tr.name)}</span>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="given-name" />
              </label>
              <label>
                <span>{t(tr.email)}</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={120} autoComplete="email" />
              </label>
            </div>
            <label className="rv-full">
              <span>{t(tr.comment)}</span>
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={1000} rows={5} required />
            </label>

            <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
              <label htmlFor="rv-website">Website</label>
              <input id="rv-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            <button type="submit" disabled={sending}>{sending ? t(tr.sending) : t(tr.send)}</button>
            <p className={`rv-status${ok ? ' ok' : ''}`} role="status" aria-live="polite">{status}</p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Reviews;
