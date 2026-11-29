<script setup lang="ts">
import { useHead, useRuntimeConfig, ref } from '#imports';

useHead({
  title: 'Регистрация — OBYOM',
  meta: [{ name: 'description', content: 'Создание аккаунта OBYOM.' }],
});

const config = useRuntimeConfig();
const email = ref('');
const password = ref('');
const passwordConfirmation = ref('');
const name = ref('');
const phone = ref('');
const error = ref('');
const pending = ref(false);
const success = ref(false);

async function submit() {
  error.value = '';
  success.value = false;
  if (password.value !== passwordConfirmation.value) {
    error.value = 'Пароли не совпадают.';
    return;
  }
  pending.value = true;
  try {
    await $fetch(`${config.public.apiBase}/v1/register`, {
      method: 'POST',
      body: { email: email.value, password: password.value, name: name.value, phone: phone.value },
    });
    success.value = true;
  } catch (cause: unknown) {
    error.value = cause instanceof Error ? cause.message : 'Не удалось создать аккаунт.';
  } finally {
    pending.value = false;
  }
}
</script>

<template>
  <section class="auth-page">
    <div class="auth-card">
      <p class="eyebrow">OBYOM account</p>
      <h1>Создать аккаунт</h1>
      <p class="auth-lead">Регистрация по email и паролю.</p>
      <form class="auth-form" @submit.prevent="submit">
        <label>Имя<input v-model="name" type="text" autocomplete="name" required maxlength="50"></label>
        <label>Телефон<input v-model="phone" type="tel" autocomplete="tel" required maxlength="45"></label>
        <label>Email<input v-model="email" type="email" autocomplete="email" required maxlength="245"></label>
        <label>Пароль<input v-model="password" type="password" autocomplete="new-password" required minlength="8" maxlength="100"></label>
        <label>Повторите пароль<input v-model="passwordConfirmation" type="password" autocomplete="new-password" required minlength="8" maxlength="100"></label>
        <p v-if="error" class="auth-message auth-error" role="alert">{{ error }}</p>
        <p v-if="success" class="auth-message auth-success" role="status">Аккаунт создан. Теперь можно войти.</p>
        <button class="button button-primary" type="submit" :disabled="pending">{{ pending ? 'Создаём…' : 'Зарегистрироваться' }}</button>
      </form>
      <p class="auth-switch">Уже есть аккаунт? <NuxtLink to="/loga">Войти</NuxtLink></p>
    </div>
  </section>
</template>
