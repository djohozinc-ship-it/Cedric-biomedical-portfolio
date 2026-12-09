import React, { useEffect, useState } from "react";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import LightModeIcon from '@mui/icons-material/LightMode';
import List from '@mui/material/List';
import ListIcon from '@mui/icons-material/List';
import { scrollToSection } from '../utils/scrollToSection';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import { Tr, useLanguage } from '../i18n/LanguageContext';

const drawerWidth = 240;
const navItems: [Tr, string][] = [
  [{ fr: 'Expertise', en: 'Expertise', tr: 'Uzmanlık', zh: '专业能力', ru: 'Экспертиза' }, 'expertise'],
  [{ fr: 'Parcours', en: 'Background', tr: 'Özgeçmiş', zh: '履历', ru: 'Путь' }, 'history'],
  [{ fr: 'Certifications', en: 'Certifications', tr: 'Sertifikalar', zh: '证书', ru: 'Сертификаты' }, 'certifications'],
  [{ fr: 'Événements', en: 'Events', tr: 'Etkinlikler', zh: '活动', ru: 'События' }, 'events'],
  [{ fr: 'Projets', en: 'Projects', tr: 'Projeler', zh: '项目', ru: 'Проекты' }, 'projects'],
  [{ fr: 'Galerie', en: 'Gallery', tr: 'Galeri', zh: '图库', ru: 'Галерея' }, 'gallery'],
  [{ fr: 'Avis', en: 'Reviews', tr: 'Yorumlar', zh: '评价', ru: 'Отзывы' }, 'reviews'],
  [{ fr: 'Contact', en: 'Contact', tr: 'İletişim', zh: '联系', ru: 'Контакты' }, 'contact'],
];

function Navigation({parentToChild, modeChange}: any) {
  const {mode} = parentToChild;
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById("navigation");
      if (navbar) {
        const isScrolled = window.scrollY > navbar.clientHeight;
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const drawer = (
    <Box
      className="navigation-bar-responsive"
      onClick={handleDrawerToggle}
      sx={{
        textAlign: 'center',
        color: mode === 'dark' ? '#f8f9fa' : '#0d1116',
        '& p, & span': { color: 'inherit' },
        '& .MuiListItemButton-root, & .MuiListItemText-primary': { color: 'inherit' },
      }}
    >
      <p className="mobile-menu-top"><ListIcon/>Menu</p>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item[1]} disablePadding>
            <ListItemButton sx={{ textAlign: 'center' }} onClick={() => scrollToSection(item[1])}>
              <ListItemText primary={t(item[0])} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar component="nav" id="navigation" className={`navbar-fixed-top${scrolled ? ' scrolled' : ''}`}>
        <Toolbar className='navigation-bar'>
          <IconButton
            color="inherit"
            aria-label={t({ fr: 'Ouvrir le menu', en: 'Open the menu', tr: 'Menüyü aç', zh: '打开菜单', ru: 'Открыть меню' })}
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton
            color="inherit"
            onClick={() => modeChange()}
            aria-label={mode === 'dark'
              ? t({ fr: 'Activer le mode clair', en: 'Switch to light mode', tr: 'Açık moda geç', zh: '切换到浅色模式', ru: 'Включить светлую тему' })
              : t({ fr: 'Activer le mode sombre', en: 'Switch to dark mode', tr: 'Koyu moda geç', zh: '切换到深色模式', ru: 'Включить тёмную тему' })}
            title={mode === 'dark'
              ? t({ fr: 'Mode clair', en: 'Light mode', tr: 'Açık mod', zh: '浅色模式', ru: 'Светлая тема' })
              : t({ fr: 'Mode sombre', en: 'Dark mode', tr: 'Koyu mod', zh: '深色模式', ru: 'Тёмная тема' })}
          >
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          <LanguageSwitcher />
          </Box>
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            {navItems.map((item) => (
              <Button key={item[1]} onClick={() => scrollToSection(item[1])} sx={{ color: '#fff' }}>
                {t(item[0])}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: mode === 'dark' ? '#0d1116' : '#f8f9fa',
              color: mode === 'dark' ? '#f8f9fa' : '#0d1116',
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </Box>
  );
}

export default Navigation;
