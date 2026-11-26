<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue';
import { useHead } from '#imports';

const processCards = [
  { title: 'Мастерская создаёт ссылку', description: 'Название, номер заказа и описание модели. Ссылка действует 7 дней.' },
  { title: 'Клиент загружает STL', description: 'Без регистрации и авторизации. Модель сразу появляется в браузере.' },
  { title: 'Клиент нажимает «Подтвердить»', description: 'Перед подтверждением OBYOM предупреждает: другую модель по этой ссылке загрузить нельзя.' },
  { title: 'Сотрудник проверяет и скачивает', description: 'Проверяет внешний вид и версию, подтверждает модель и скачивает файл.' },
];

useHead({
  title: 'OBYOM — подтвердите нужную STL-модель до печати',
  meta: [
    { name: 'description', content: 'OBYOM помогает мастерским 3D-печати принять STL от клиента, проверить модель в браузере и подтвердить нужную версию.' },
    { name: 'robots', content: 'index,follow' },
  ],
});

let cleanupProcessDeck: (() => void) | undefined;
onMounted(() => {
  const cards = [...document.querySelectorAll<HTMLElement>('.process-card')];
  const shells = cards.map((card) => card.closest<HTMLElement>('.process-card-shell'));
  const desktop = window.matchMedia('(min-width: 1200px)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pinStart = 51;
  const stackStep = 56;
  const depthScale = 0.016;
  let frame = 0;
  let sources: number[] = [];
  let widths: number[] = [];
  let lefts: number[] = [];
  let nextSectionTop = 0;
  let deckBottom = 0;
  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  const measure = () => {
    sources = shells.map((shell) => shell ? shell.getBoundingClientRect().top + scrollY : 0);
    widths = cards.map((card) => card.getBoundingClientRect().width);
    lefts = cards.map((card) => card.getBoundingClientRect().left);
    const next = document.querySelector<HTMLElement>('#pilot');
    nextSectionTop = next ? next.getBoundingClientRect().top + scrollY : 0;
    const height = Math.max(310, ...cards.map((card) => card.getBoundingClientRect().height));
    deckBottom = pinStart + stackStep * Math.max(cards.length - 1, 0) + height;
  };
  const reset = () => cards.forEach((card) => ['transform', 'opacity', 'box-shadow', 'z-index', 'position', 'top', 'left', 'width'].forEach((property) => card.style.removeProperty(property)));
  const update = () => {
    frame = 0;
    if (!desktop.matches || reduced.matches || !cards.length || nextSectionTop - scrollY <= deckBottom) { reset(); return; }
    const distance = innerHeight * 0.42;
    const states = cards.map((_, index) => clamp((scrollY - ((sources[index] || 0) - pinStart - distance)) / distance));
    const enteringIndex = states.findIndex((progress) => progress < 1 && progress > 0);
    const frontIndex = enteringIndex >= 0 ? Math.max(0, enteringIndex - 1) : states.reduce((last, progress, index) => progress >= 1 ? index : last, -1);
    cards.forEach((card, index) => {
      const progress = states[index] ?? 0;
      const entering = index === enteringIndex;
      const inDeck = progress >= 1 || (entering && progress > 0);
      const depth = index < frontIndex ? frontIndex - index : 0;
      const offset = (sources[index] || 0) - scrollY - pinStart;
      if (inDeck) {
        card.style.position = 'fixed'; card.style.top = `${pinStart + stackStep * depth}px`; card.style.left = `${lefts[index]}px`; card.style.width = `${widths[index]}px`; card.style.zIndex = String(entering ? 30 : 10 + index);
      } else { card.style.removeProperty('position'); card.style.removeProperty('top'); card.style.removeProperty('left'); card.style.removeProperty('width'); card.style.zIndex = '1'; }
      card.style.transform = `translate3d(0, ${(entering ? offset * (1 - progress) : 0).toFixed(2)}px, 0) scale(${(1 - depthScale * depth).toFixed(4)})`;
      card.style.opacity = (entering ? Math.max(0.86, progress) : 1 - Math.min(0.045, depth * 0.015)).toFixed(3);
      card.style.boxShadow = `0 ${Math.round(16 - 2 * depth)}px ${Math.round(46 - 4 * depth)}px rgba(0,0,0,${(0.14 + 0.02 * depth).toFixed(3)})`;
    });
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  const resize = () => { reset(); measure(); schedule(); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', resize, { passive: true });
  desktop.addEventListener?.('change', resize); reduced.addEventListener?.('change', schedule);
  measure(); schedule();
  cleanupProcessDeck = () => { cancelAnimationFrame(frame); removeEventListener('scroll', schedule); removeEventListener('resize', resize); desktop.removeEventListener?.('change', resize); reduced.removeEventListener?.('change', schedule); reset(); };
});
onBeforeUnmount(() => cleanupProcessDeck?.());
</script>

<template>
  <section class="manifesto">
    <p class="manifesto-intro">Добавьте <strong>OBYOM</strong> в свой</p>
    <ul class="manifesto-list">
      <li><strong>Сайт</strong><span>Живая точка входа в вашу работу.</span></li>
      <li><strong>Проект</strong><span>Модель, версия и общее направление.</span></li>
      <li><strong>Решение</strong><span>Весь рабочий процесс — в одном фокусе.</span></li>
    </ul>
  </section>

  <section class="hero" aria-labelledby="hero-title">
    <p class="eyebrow">Для мастерских 3D-печати</p>
    <h1 id="hero-title">Подтвердите нужную модель до печати.</h1>
    <p class="hero-copy">OBYOM даёт клиенту ссылку для загрузки STL, показывает модель в браузере и помогает мастерской подтвердить именно ту версию, которая пойдёт дальше в работу.</p>
    <div class="proof"><span><i></i>Без CAD для клиента</span><span><i></i>STL до 100 МБ</span><span><i></i>Ссылка на 7 дней</span></div>
  </section>

  <ObyomViewer model-path="/assets/3dmodels/stl/OBYOM_LOGO-47173defdc07.stl" model-label="OBYOM Logo" />

  <section class="problem-section" aria-labelledby="problem-title">
    <div class="section-intro problem-content">
      <p class="eyebrow">Проблема</p>
      <h2 id="problem-title">Мессенджер не фиксирует, какая модель правильная.</h2>
      <p>Клиент может прислать не тот STL, а сотруднику придётся открыть файл на десктопе и разбираться с версиями вручную.</p>
    </div>
    <div class="problem-grid">
      <article class="problem"><h3>Лишнее время</h3><p>Чтобы просто посмотреть модель, сотруднику нужно открыть её в отдельном приложении.</p></article>
      <article class="problem"><h3>Неправильная версия</h3><p>В переписке легко потерять контекст и перепутать последний файл с предыдущим.</p></article>
      <article class="problem"><h3>Ошибка обнаруживается поздно</h3><p>Клиент может не понять, что отправил не ту модель, пока мастерская уже не начала работу.</p></article>
    </div>
  </section>

  <section id="how" class="process-section" aria-labelledby="how-title">
    <div class="section-intro"><p class="eyebrow">Один понятный процесс</p><h2 id="how-title">От ссылки до подтверждённой версии.</h2><p>В пилоте мастерская создаёт ссылку вручную. Клиент и сотрудник последовательно смотрят на одну модель.</p></div>
    <div class="process-cards">
      <article v-for="(card, index) in processCards" :key="card.title" class="process-card-shell">
        <div class="process-card"><div class="process-card-copy"><span class="process-card-index">Шаг {{ index + 1 }}</span><strong>{{ card.title }}</strong><p>{{ card.description }}</p></div><div class="process-graphic" aria-hidden="true"><span>{{ String(index + 1).padStart(2, '0') }}</span></div></div>
      </article>
    </div>
  </section>

  <section id="pilot" aria-labelledby="pilot-title">
    <div class="section-intro"><p class="eyebrow">Первый пилот</p><h2 id="pilot-title">Начните с одного реального заказа.</h2><p>OBYOM не заменяет ваш production workflow. Он закрывает конкретный момент: приём, просмотр и подтверждение STL перед дальнейшей обработкой.</p></div>
    <div class="feature-grid">
      <article class="feature"><strong>Браузер вместо CAD</strong><span>Клиент и сотрудник смотрят модель без установки дополнительного ПО.</span></article>
      <article class="feature"><strong>Одна версия в фокусе</strong><span>Статус заказа и файл остаются связаны с одной ссылкой.</span></article>
      <article class="feature"><strong>Данные мастерской отдельно</strong><span>Личный кабинет показывает только свои заказы, ссылки и историю.</span></article>
    </div>
  </section>

  <section class="result-section" aria-labelledby="confirm-title">
    <div class="final result-content"><div class="section-intro"><p class="eyebrow">Результат</p><h2 id="confirm-title">Обе стороны видят, что модель принята.</h2><p>После проверки сотрудником клиент при повторном открытии ссылки видит статус «Подтверждено сотрудником». Скачивание файла и дальнейшее производство остаются у мастерской.</p></div><div class="confirm-card"><div class="confirm-row"><span>Заказ</span><b>#OB-1042</b></div><div class="confirm-row"><span>Модель</span><b>Корпус камеры</b></div><div class="confirm-row"><span>Версия</span><b>camera-body-v3.stl</b></div><div class="confirm-row"><span>Статус</span><span class="confirm-mark">✓</span></div></div></div>
  </section>
</template>
