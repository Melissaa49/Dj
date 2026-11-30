<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  intro?: string
}>()
</script>

<template>
  <section class="page-hero">
    <div class="page-hero__glow" aria-hidden="true" />
    <div class="container">
      <span class="eyebrow">{{ eyebrow }}</span>
      <h1 class="display title-lg">{{ title }}</h1>
      <p v-if="intro" class="lead">{{ intro }}</p>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  position: relative;
  padding: clamp(150px, 18vw, 210px) 0 clamp(48px, 6vw, 80px);
  overflow: hidden;
  border-bottom: 1px solid var(--line-soft);
}

.page-hero__glow {
  position: absolute;
  inset: -40% -10% auto auto;
  width: 70vw;
  height: 70vw;
  max-width: 900px;
  max-height: 900px;
  background: radial-gradient(circle, rgba(201, 162, 122, 0.12), transparent 65%);
  pointer-events: none;
}

.page-hero .container {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-hero .lead {
  margin: 0;
}
</style>
