<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const props = withDefaults(defineProps<{
  modelPath: string;
  modelLabel?: string;
  bare?: boolean;
}>(), { modelLabel: '3D model' });

const canvas = ref<HTMLCanvasElement | null>(null);
const status = ref('Проверяем поддержку WebGPU…');
const message = ref('Загружаем просмотрщик…');
let viewer: { start(): Promise<void>; load(path: string): Promise<void>; destroy(): void } | null = null;
let startGeneration = 0;

onMounted(async () => {
  const generation = ++startGeneration;
  if (!canvas.value) return;
  if (!('gpu' in navigator)) {
    status.value = 'WebGPU недоступен';
    message.value = 'Используйте современный браузер с включённым WebGPU.';
    return;
  }

  try {
    const { OBYOM } = await import('obyom-3d');
    if (generation !== startGeneration) return;
    viewer = new OBYOM({ canvas: canvas.value, params: {} });
    const instance = viewer;
    await instance.start();
    if (generation !== startGeneration || viewer !== instance) return;
    await instance.load(props.modelPath);
    if (generation !== startGeneration || viewer !== instance) return;
    status.value = 'Ready';
    message.value = '';
  } catch (error) {
    console.error('Failed to initialize OBYOM viewer', error);
    status.value = 'Просмотрщик недоступен';
    message.value = 'Не удалось запустить модель в этом браузере.';
  }
});

onBeforeUnmount(() => {
  startGeneration += 1;
  viewer?.destroy();
  viewer = null;
});
</script>

<template>
  <div class="viewer-card" :class="{ 'viewer-card-bare': props.bare }">
    <div v-if="!props.bare" class="viewer-heading">
      <p class="eyebrow">Интерактивный просмотр</p>
      <p class="status" role="status" aria-live="polite">{{ status }}</p>
    </div>
    <div class="canvas-frame">
      <canvas ref="canvas" :aria-label="`${props.modelLabel} interactive 3D preview`" />
      <p v-if="message" class="message">{{ message }}</p>
    </div>
    <p v-if="!props.bare" class="hint">↔ Перетаскивайте модель для вращения. Поддерживаются сенсорные жесты.</p>
  </div>
</template>
