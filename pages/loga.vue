<script setup lang="ts">
import { useHead, useRuntimeConfig, ref } from '#imports';

useHead({
  title: 'Вход — OBYOM',
  meta: [{ name: 'description', content: 'Вход в аккаунт OBYOM.' }],
});

const config = useRuntimeConfig();
const email = ref('');
const password = ref('');
const error = ref('');
const pending = ref(false);
const success = ref(false);

async function submit() {
  error.value = '';
  success.value = false;
  pending.value = true;
  try {
    const response = await $fetch<{ accessToken?: string; refreshToken?: string }>(`${config.public.apiBase}/v1/login`, {
      method: 'POST',
      body: { email: email.value, password: password.value },
    });
    if (response.accessToken) localStorage.setItem('obyom_access_token', response.accessToken);
    if (response.refreshToken) localStorage.setItem('obyom_refresh_token', response.refreshToken);
    success.value = true;
  } catch (cause: unknown) {
    error.value = cause instanceof Error ? cause.message : 'Не удалось выполнить вход.';
  } finally {
    pending.value = false;
  }
}
</script>

<template>
  <section class="auth-page">
    <div class="auth-card">
      <p class="eyebrow">OBYOM account</p>
      <h1>Войти</h1>
      <p class="auth-lead">Введите email и пароль, чтобы продолжить.</p>
      <form class="auth-form" @submit.prevent="submit">
        <label>Email<input v-model="email" type="email" autocomplete="email" required maxlength="245"></label>
        <label>Пароль<input v-model="password" type="password" autocomplete="current-password" required maxlength="100"></label>
        <p v-if="error" class="auth-message auth-error" role="alert">{{ error }}</p>
        <p v-if="success" class="auth-message auth-success" role="status">Вход выполнен.</p>
        <button class="button button-primary" type="submit" :disabled="pending">{{ pending ? 'Входим…' : 'Войти' }}</button>
      </form>
      <p class="auth-switch">Нет аккаунта? <NuxtLink to="/rega">Зарегистрироваться</NuxtLink></p>
    </div>
  </section>
</template>
