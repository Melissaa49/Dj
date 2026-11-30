<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

useSeoMeta({
  title: props.error.statusCode === 404 ? 'Page introuvable' : 'Erreur',
  robots: 'noindex'
})

const handleClear = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="error">
    <span class="eyebrow">{{ error.statusCode }}</span>
    <h1 class="display title-lg">
      {{ error.statusCode === 404 ? 'Cette page a quitté la piste.' : 'Un petit souci technique.' }}
    </h1>
    <p class="lead">
      {{ error.statusCode === 404 ? 'La page demandée n’existe pas ou a été déplacée.' : 'Réessayez dans un instant.' }}
    </p>
    <button class="btn" type="button" @click="handleClear">
      Retour à l'accueil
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
</style>
