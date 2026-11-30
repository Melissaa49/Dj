<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => props.error.statusCode === 404 ? t('error.notFoundTitle') : t('error.errorTitle'),
  robots: 'noindex'
})

const isDev = import.meta.dev
if (import.meta.client) console.error('[erreur]', props.error)

const handleClear = () => clearError({ redirect: localePath('/') })
</script>

<template>
  <div class="error">
    <span class="eyebrow">{{ error.statusCode }}</span>
    <h1 class="display title-lg">
      {{ error.statusCode === 404 ? t('error.notFoundHeading') : t('error.errorHeading') }}
    </h1>
    <p class="lead">
      {{ error.statusCode === 404 ? t('error.notFoundText') : t('error.errorText') }}
    </p>
    <pre v-if="isDev && error.statusCode !== 404" class="error__debug">{{ error.message }}{{ error.stack ? '\n\n' + error.stack : '' }}</pre>
    <button class="btn" type="button" @click="handleClear">
      {{ t('error.back') }}
      <UiArrowIcon />
    </button>
  </div>
</template>

<style scoped>
.error {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  padding: var(--gutter);
  text-align: center;
  background: radial-gradient(circle at 50% 40%, rgba(201, 162, 122, 0.1), transparent 60%), var(--bg);
}

.error .lead {
  margin: 0;
}

.error__debug {
  max-width: min(900px, 100%);
  max-height: 40vh;
  overflow: auto;
  margin: 0;
  padding: 16px 20px;
  text-align: left;
  font-size: 0.78rem;
  line-height: 1.5;
  white-space: pre-wrap;
  color: #f0c2b4;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(240, 194, 180, 0.3);
}
</style>
