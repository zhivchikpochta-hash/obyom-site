<script setup lang="ts">
import { ref } from 'vue';
import { useHead } from '#imports';

useHead({ title: 'Демо интерактивного 3D-просмотрщика — OBYOM' });
const model = ref('/assets/3dmodels/stl/OBYOM_LOGO-47173defdc07.stl');
const label = ref('Логотип OBYOM');
const models = [
  { path: '/assets/3dmodels/stl/OBYOM_LOGO-47173defdc07.stl', label: 'Логотип OBYOM' },
  { path: '/assets/3dmodels/stl/EDF+Rotor.stl', label: 'Ротор EDF' },
];
</script>

<template>
  <section class="docs-hero"><p class="eyebrow">Интерактивные модели</p><h1>Посмотрите, как модель работает в браузере.</h1><p class="docs-lead">Выберите модель, вращайте её и изучите браузерный preview, которым можно поделиться с клиентом.</p></section>
  <div class="model-picker"><button v-for="item in models" :key="item.path" class="model-choice" :aria-current="model === item.path" @click="model = item.path; label = item.label">{{ item.label }}</button></div>
  <ObyomViewer bare :key="model" :model-path="model" :model-label="label" />
  <section class="feature-grid"><div class="feature"><strong>Вращение</strong><span>Рассмотрите форму под любым углом.</span></div><div class="feature"><strong>Ссылка</strong><span>Отправьте клиенту ссылку вместо скриншота.</span></div><div class="feature"><strong>Подтверждение</strong><span>Привяжите обратную связь к точной версии модели.</span></div></section>
</template>
