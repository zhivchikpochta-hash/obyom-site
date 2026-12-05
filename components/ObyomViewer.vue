<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const props = withDefaults(defineProps<{
  modelPath: string;
  modelLabel?: string;
  bare?: boolean;
}>(), { modelLabel: '3D model' });

const canvas = ref<HTMLCanvasElement | null>(null);
const status = ref('Checking WebGPU support…');
const message = ref('Loading viewer…');
let viewer: { start(): Promise<void>; load(path: string): Promise<void>; destroy(): void } | null = null;
let startGeneration = 0;

onMounted(async () => {
  const generation = ++startGeneration;
  if (!canvas.value) return;
  if (!('gpu' in navigator)) {
    status.value = 'WebGPU unavailable';
    message.value = 'Use a current browser with WebGPU enabled.';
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
    status.value = 'Viewer unavailable';
    message.value = 'The model could not be initialized in this browser.';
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
      <p class="eyebrow">Interactive preview</p>
      <p class="status" role="status" aria-live="polite">{{ status }}</p>
    </div>
    <div class="canvas-frame">
      <canvas ref="canvas" :aria-label="`${props.modelLabel} interactive 3D preview`" />
      <p v-if="message" class="message">{{ message }}</p>
    </div>
    <p v-if="!props.bare" class="hint">↔ Drag to rotate the model. Touch gestures are supported.</p>
  </div>
</template>
