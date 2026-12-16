import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { scrollToSection } from '../utils/scrollToSection';
import '../assets/styles/Main.scss';
import { useLanguage } from '../i18n/LanguageContext';

function Main() {
  const { t } = useLanguage();
  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img
            src={`${process.env.PUBLIC_URL}/images/cedric.jpg`}
            alt="Cédric Djohozin"
            width="190"
            height="190"
            decoding="async"
          />
        </div>

        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/djohozinc-ship-it" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://www.linkedin.com/in/concepteurdemaintenance" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="mailto:djohozinc@gmail.com" aria-label={t({ fr: 'Envoyer un e-mail', en: 'Send an email', tr: 'E-posta gönder', zh: '发送电子邮件', ru: 'Отправить письмо' })}>
              <EmailIcon />
            </a>
          </div>

          <h1>Cédric DJOHOZIN</h1>

          <p>
            {t({
              fr: 'Maintenance biomédicale • Installation et mise en service • Instrumentation • Conception et prototypage de dispositifs médicaux',
              en: 'Biomedical maintenance • Installation and commissioning • Instrumentation • Medical device design and prototyping',
              tr: 'Biyomedikal bakım • Kurulum ve devreye alma • Enstrümantasyon • Tıbbi cihaz tasarımı ve prototipleme',
              zh: '生物医学设备维护 • 安装与调试 • 生物医学仪器 • 医疗设备设计与原型开发',
              ru: 'Биомедицинское обслуживание • Установка и ввод в эксплуатацию • Приборостроение • Проектирование и прототипирование медицинских устройств'
            })}
          </p>

          <h2 lang="en">Biomedical Engineering: The Best Way to Use Technology</h2>

          <div className="hero-actions">
            <button type="button" className="hero-btn hero-btn-primary" onClick={() => scrollToSection('projects')}>
              {t({ fr: 'Voir mes projets', en: 'View my projects', tr: 'Projelerimi gör', zh: '查看我的项目', ru: 'Смотреть проекты' })}
            </button>
            <button type="button" className="hero-btn" onClick={() => scrollToSection('contact')}>
              {t({ fr: 'Me contacter', en: 'Contact me', tr: 'Bana ulaşın', zh: '联系我', ru: 'Связаться со мной' })}
            </button>
            <a className="hero-btn hero-btn-email" href="mailto:djohozinc@gmail.com">
              {t({ fr: 'Écrire un e-mail', en: 'Send an email', tr: 'E-posta gönder', zh: '发送电子邮件', ru: 'Написать по электронной почте' })}
            </a>
            <a className="hero-btn hero-btn-whatsapp" href="https://wa.me/2290164834924" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {t({ fr: 'WhatsApp', en: 'WhatsApp', tr: 'WhatsApp', zh: 'WhatsApp', ru: 'WhatsApp' })}
            </a>
          </div>

          <div className="mobile_social_icons">
            <a href="https://github.com/djohozinc-ship-it" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a href="https://www.linkedin.com/in/concepteurdemaintenance" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="mailto:djohozinc@gmail.com" aria-label={t({ fr: 'Envoyer un e-mail', en: 'Send an email', tr: 'E-posta gönder', zh: '发送电子邮件', ru: 'Отправить письмо' })}>
              <EmailIcon />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
