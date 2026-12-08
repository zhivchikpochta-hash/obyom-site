<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useHead } from '#imports';

type Locale = 'ru' | 'en';

const locale = ref<Locale>('ru');

const copy = {
  ru: {
    title: 'Документация OBYOM — запуск WebGPU 3D-библиотеки',
    eyebrow: 'Документация',
    heading: 'Подключите OBYOM к своему проекту.',
    lead: 'Установите пакет, подключите canvas и загрузите первую 3D-модель с помощью небольшой асинхронной настройки.',
    requirementsLabel: 'Требования',
    requirementsTitle: 'Начните с браузера с поддержкой WebGPU.',
    requirementsText: 'OBYOM работает в браузере и требует доступа к WebGPU. Используйте актуальную версию Chrome, Edge, Safari или Firefox с включённым WebGPU.',
    installLabel: 'Установка',
    installTitle: 'Добавьте пакет в приложение.',
    initializeLabel: 'Инициализация',
    initializeTitle: 'Подключите viewer к canvas.',
    deployLabel: 'Публикация',
    deployTitle: 'Разместите собранное приложение по HTTP(S).',
    deployText: 'Bundle, файлы моделей и статические ресурсы должны быть доступны по указанным в коде путям.',
    tryViewer: 'Открыть viewer ↗',
    versionsLabel: 'Версии библиотеки',
    versionsTitle: 'Выберите стабильную или последнюю версию.',
    versionsText: 'В npm опубликованы версии 0.1.0 и 0.1.1. Тег latest сейчас указывает на 0.1.1.',
    npmLabel: 'npm-пакеты',
    npmLatest: 'npm latest: 0.1.1',
    npmVersion: 'Версия',
    packagePage: 'Страница пакета',
    installVersion: 'Установить эту версию',
    browserLabel: 'Browser-файлы на obyom.org',
    stable: 'Стабильная версия сайта',
    latest: 'Последняя версия сайта',
    bundle: 'Browser bundle',
    types: 'TypeScript-типы',
    manifest: 'Манифест всех версий',
  },
  en: {
    title: 'OBYOM Documentation — Get Started with the WebGPU 3D Library',
    eyebrow: 'Documentation',
    heading: 'Get OBYOM running in your project.',
    lead: 'Install the package, mount a canvas, and load your first 3D model with a small async setup.',
    requirementsLabel: 'Requirements',
    requirementsTitle: 'Start with a WebGPU-ready browser.',
    requirementsText: 'OBYOM runs in the browser and needs WebGPU access. Use a current Chrome, Edge, Safari, or Firefox release with WebGPU enabled.',
    installLabel: 'Install',
    installTitle: 'Add the package to your application.',
    initializeLabel: 'Initialize',
    initializeTitle: 'Mount a viewer on a canvas.',
    deployLabel: 'Deploy',
    deployTitle: 'Serve the built application over HTTP(S).',
    deployText: 'Keep the bundle, model files, and static assets available at their referenced paths.',
    tryViewer: 'Try the viewer ↗',
    versionsLabel: 'Library versions',
    versionsTitle: 'Choose the stable or latest release.',
    versionsText: 'The npm package currently has versions 0.1.0 and 0.1.1. The npm latest tag points to 0.1.1.',
    npmLabel: 'npm packages',
    npmLatest: 'npm latest: 0.1.1',
    npmVersion: 'Version',
    packagePage: 'Package page',
    installVersion: 'Install this version',
    browserLabel: 'Browser files on obyom.org',
    stable: 'Stable site release',
    latest: 'Latest site release',
    bundle: 'Browser bundle',
    types: 'TypeScript definitions',
    manifest: 'Manifest of all versions',
  },
} as const;

const text = computed(() => copy[locale.value]);

useHead(() => ({
  title: text.value.title,
  htmlAttrs: { lang: locale.value },
}));

onMounted(() => {
  const saved = localStorage.getItem('obyom-docs-locale');
  if (saved === 'ru' || saved === 'en') locale.value = saved;
});

function setLocale(value: Locale) {
  locale.value = value;
  localStorage.setItem('obyom-docs-locale', value);
}
</script>

<template>
  <section class="docs-hero">
    <div class="docs-language" aria-label="Language">
      <button type="button" :class="{ active: locale === 'ru' }" :aria-pressed="locale === 'ru'" @click="setLocale('ru')">RU</button>
      <button type="button" :class="{ active: locale === 'en' }" :aria-pressed="locale === 'en'" @click="setLocale('en')">EN</button>
    </div>
    <p class="eyebrow">{{ text.eyebrow }}</p>
    <h1>{{ text.heading }}</h1>
    <p class="docs-lead">{{ text.lead }}</p>
  </section>
  <article class="guide">
    <section class="guide-section">
      <p class="step-label">{{ text.requirementsLabel }}</p>
      <h2>{{ text.requirementsTitle }}</h2>
      <p>{{ text.requirementsText }}</p>
    </section>
    <section class="guide-section">
      <p class="step-label">{{ text.installLabel }}</p>
      <h2>{{ text.installTitle }}</h2>
      <pre class="code-block"><code>npm install obyom-3d</code></pre>
    </section>
    <section class="guide-section">
      <p class="step-label">{{ text.initializeLabel }}</p>
      <h2>{{ text.initializeTitle }}</h2>
      <pre class="code-block"><code>import { OBYOM } from 'obyom-3d';

const obyom = new OBYOM({ canvas: '#viewer', params: {} });
await obyom.start();
await obyom.load('/assets/model.stl');</code></pre>
    </section>
    <section class="guide-section">
      <p class="step-label">{{ text.deployLabel }}</p>
      <h2>{{ text.deployTitle }}</h2>
      <p>{{ text.deployText }}</p>
      <NuxtLink class="button button-primary" to="/demo">{{ text.tryViewer }}</NuxtLink>
    </section>
    <section class="guide-section version-section">
      <p class="step-label">{{ text.versionsLabel }}</p>
      <h2>{{ text.versionsTitle }}</h2>
      <p>{{ text.versionsText }}</p>
      <h3>{{ text.npmLabel }} <span class="version-note">{{ text.npmLatest }}</span></h3>
      <div class="version-links">
        <a href="https://www.npmjs.com/package/obyom-3d/v/0.1.0" target="_blank" rel="noreferrer"><span>{{ text.npmVersion }} 0.1.0</span> <span>{{ text.packagePage }}</span></a>
        <a href="https://www.npmjs.com/package/obyom-3d/v/0.1.1" target="_blank" rel="noreferrer"><span>{{ text.npmVersion }} 0.1.1</span> <span>{{ text.packagePage }}</span></a>
        <a href="https://www.npmjs.com/package/obyom-3d#installation" target="_blank" rel="noreferrer"><span>npm install obyom-3d</span> <span>{{ text.npmLatest }}</span></a>
      </div>
      <h3>{{ text.browserLabel }}</h3>
      <div class="version-links">
        <a href="/library/0.1.0/obyom-3d.js">{{ text.stable }} <span>{{ text.bundle }}</span></a>
        <a href="/library/latest/obyom-3d.js">{{ text.latest }} <span>{{ text.bundle }}</span></a>
        <a href="/library/0.1.0/index.d.ts">{{ text.types }} <span>0.1.0</span></a>
        <a href="/library/manifest.json">{{ text.manifest }} <span>JSON</span></a>
      </div>
    </section>
  </article>
</template>
