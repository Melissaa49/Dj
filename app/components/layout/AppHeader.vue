<script setup lang="ts">
import { navLinks, site } from '~/data/site'

const route = useRoute()
const scrolled = ref(false)
const open = ref(false)

const onScroll = () => {
  scrolled.value = window.scrollY > 40
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(() => route.fullPath, () => {
  open.value = false
})

watch(open, (value) => {
  if (import.meta.client) document.body.style.overflow = value ? 'hidden' : ''
})

const isActive = (to: string) => to === '/' ? route.path === '/' && !route.hash : route.path === to
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': scrolled || open }">
    <div class="header__inner container">
      <NuxtLink to="/" class="logo" aria-label="Accueil">
        <span class="logo__text">{{ site.name }}</span>
        <span class="logo__slash" aria-hidden="true" />
      </NuxtLink>

      <nav class="nav" aria-label="Navigation principale">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="nav__link"
          :class="{ 'is-active': isActive(link.to) }"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <NuxtLink to="/contact" class="btn header__cta">Réserver</NuxtLink>

      <button
        class="burger"
        type="button"
        :aria-expanded="open"
        aria-controls="menu-mobile"
        :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'"
        @click="open = !open"
      >
        <span /><span /><span />
      </button>
    </div>

    <Transition name="menu">
      <div v-if="open" id="menu-mobile" class="menu">
        <nav class="menu__nav" aria-label="Navigation mobile">
          <NuxtLink
            v-for="(link, i) in navLinks"
            :key="link.to"
            :to="link.to"
            class="menu__link display"
            :style="{ '--i': i }"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
        <NuxtLink to="/contact" class="btn btn--solid">
          Réserver votre date
          <UiArrowIcon />
        </NuxtLink>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  transition: background 0.5s var(--ease), border-color 0.5s var(--ease), backdrop-filter 0.5s;
  border-bottom: 1px solid transparent;
}

.header.is-scrolled {
  background: rgba(13, 11, 9, 0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom-color: var(--line-soft);
}

.header__inner {
  height: 88px;
  display: flex;
  align-items: center;
  gap: 40px;
}

.logo {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 56px;
  padding-right: 22px;
}

.logo__text {
  font-family: var(--font-display);
  font-size: 1.85rem;
  letter-spacing: 0.04em;
  color: var(--cream);
}

.logo__slash {
  position: absolute;
  right: 0;
  top: 4px;
  width: 1px;
  height: 48px;
  background: var(--gold);
  transform: rotate(28deg);
}

.nav {
  display: flex;
  gap: clamp(20px, 3vw, 44px);
  margin-left: auto;
}

.nav__link {
  position: relative;
  font-size: 0.7rem;
  font-weight: 400;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: var(--text);
  padding-block: 8px;
  transition: color 0.3s;
}

.nav__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--gold);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s var(--ease);
}

.nav__link:hover,
.nav__link.is-active {
  color: var(--gold-light);
}

.nav__link:hover::after,
.nav__link.is-active::after {
  transform: scaleX(1);
}

.header__cta {
  min-height: 42px;
  padding: 10px 24px;
}

.burger {
  display: none;
  margin-left: auto;
  width: 44px;
  height: 44px;
  background: none;
  border: 0;
  padding: 10px 8px;
  flex-direction: column;
  justify-content: space-between;
}

.burger span {
  display: block;
  height: 1px;
  background: var(--cream);
  transition: transform 0.4s var(--ease), opacity 0.3s;
}

.burger[aria-expanded='true'] span:nth-child(1) {
  transform: translateY(11px) rotate(45deg);
}

.burger[aria-expanded='true'] span:nth-child(2) {
  opacity: 0;
}

.burger[aria-expanded='true'] span:nth-child(3) {
  transform: translateY(-11px) rotate(-45deg);
}

.menu {
  position: fixed;
  inset: 88px 0 0;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 48px;
  padding: 40px var(--gutter) 60px;
}

.menu__nav {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.menu__link {
  font-size: clamp(2.2rem, 9vw, 3rem);
  opacity: 0;
  transform: translateY(16px);
  animation: menu-in 0.7s var(--ease) forwards;
  animation-delay: calc(var(--i) * 70ms + 100ms);
}

@keyframes menu-in {
  to {
    opacity: 1;
    transform: none;
  }
}

.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.4s var(--ease);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}

@media (max-width: 960px) {
  .nav,
  .header__cta {
    display: none;
  }

  .burger {
    display: flex;
  }

  .header__inner {
    height: 76px;
  }

  .menu {
    inset: 76px 0 0;
  }
}
</style>
