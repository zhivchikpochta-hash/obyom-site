<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute } from '#imports';

const route = useRoute();
const path = computed(() => route.path);
const nav = [
  { href: '/', label: 'Home' },
  { href: '/demo', label: 'Demo' },
  { href: '/get-started', label: 'For developers' },
  { href: '/for-clients', label: 'For workshops' },
];

onMounted(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector<HTMLButtonElement>('#theme-toggle');
  const menuButton = document.querySelector<HTMLButtonElement>('#menu-toggle');
  const navigation = document.querySelector<HTMLElement>('#landing-nav');
  const stored = localStorage.getItem('obyom-landing-theme');
  if (stored === 'light') root.dataset.theme = 'light';
  const syncTheme = () => {
    const light = root.dataset.theme === 'light';
    themeButton?.setAttribute('aria-pressed', String(light));
    themeButton?.setAttribute('aria-label', light ? 'Включить тёмную тему' : 'Включить светлую тему');
    const label = themeButton?.querySelector<HTMLElement>('.theme-label');
    const icon = themeButton?.querySelector<HTMLElement>('span:first-child');
    if (label) label.textContent = light ? 'Тёмная тема' : 'Светлая тема';
    if (icon) icon.textContent = light ? '◐' : '☼';
  };
  syncTheme();
  themeButton?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('obyom-landing-theme', root.dataset.theme);
    syncTheme();
  });
  menuButton?.addEventListener('click', () => {
    const open = navigation?.classList.toggle('is-open') ?? false;
    menuButton.setAttribute('aria-expanded', String(open));
  });
  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));
});
</script>

<template>
  <div class="wrap">
    <a class="skip" href="#main">Перейти к содержимому</a>
    <header class="header">
      <NuxtLink class="brand" to="/" aria-label="OBYOM — главная"><img src="/obyom-logo.svg" alt=""><span>OBYOM</span></NuxtLink>
      <div class="header-actions">
        <nav id="landing-nav" class="nav" aria-label="Основная навигация">
          <NuxtLink v-for="item in nav" :key="item.href" :class="{ 'nav-active': path === item.href }" :to="item.href">{{ item.label }}</NuxtLink>
          <NuxtLink :class="{ 'nav-active': path === '/loga' }" to="/loga">Войти</NuxtLink>
          <NuxtLink class="nav-cta" :class="{ 'nav-active': path === '/rega' }" to="/rega">Регистрация</NuxtLink>
          <a href="#how">Как это работает</a>
          <a class="nav-cta" href="mailto:3axap777@vk.com">Связаться</a>
        </nav>
        <button id="theme-toggle" class="theme-toggle" type="button" aria-label="Включить светлую тему" aria-pressed="false"><span aria-hidden="true">☼</span><span class="theme-label">Светлая тема</span></button>
        <button id="menu-toggle" class="menu-toggle" type="button" aria-controls="landing-nav" aria-expanded="false"><span class="sr-only">Открыть меню</span><i></i><i></i><i></i></button>
      </div>
    </header>

    <main id="main"><slot /></main>

    <footer class="site-footer">
      <div class="footer-contacts"><a href="mailto:3axap777@vk.com">Contact by email</a><a href="https://t.me/iopa3axap777" target="_blank" rel="noreferrer">Telegram</a></div>
      <div class="footer-credit"><span>Developed by <a href="https://gitflic.ru/user/3axap777" target="_blank" rel="noreferrer">3axap777</a></span><span>© 2026</span></div>
    </footer>
  </div>
</template>
