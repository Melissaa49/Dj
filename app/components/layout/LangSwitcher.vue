<script setup lang="ts">
// Sélecteur FR / EN / IT : garde la page courante en changeant de langue.
withDefaults(defineProps<{ large?: boolean }>(), { large: false })

const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
</script>

<template>
  <nav class="lang" :class="{ 'lang--large': large }" :aria-label="t('lang.label')">
    <NuxtLink
      v-for="item in locales"
      :key="item.code"
      :to="switchLocalePath(item.code)"
      class="lang__link"
      :class="{ 'is-active': item.code === locale }"
      :hreflang="item.language"
      :lang="item.code"
      :aria-current="item.code === locale ? 'true' : undefined"
      :aria-label="t('lang.switchTo', { language: item.name })"
    >
      {{ item.code.toUpperCase() }}
    </NuxtLink>
  </nav>
</template>

<style scoped>
.lang {
  display: flex;
  align-items: center;
  gap: 2px;
}

.lang__link {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 30px;
  min-height: 36px;
  padding: 0 4px;
  font-family: var(--font-ui);
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  color: var(--muted);
  transition: color 0.3s;
}

.lang__link + .lang__link::before {
  content: '';
  position: absolute;
  left: -1px;
  top: 50%;
  width: 1px;
  height: 10px;
  transform: translateY(-50%);
  background: var(--line);
}

.lang__link:hover,
.lang__link.is-active {
  color: var(--gold);
}

.lang--large {
  margin-left: -12px;
}

.lang--large .lang__link {
  min-width: 48px;
  min-height: 48px;
  font-size: 0.8rem;
}
</style>
