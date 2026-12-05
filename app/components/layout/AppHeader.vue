<script setup lang="ts">
import { navLinks } from '~/data/site'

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
  document.body.style.overflow = ''
})

watch(() => route.fullPath, () => {
  open.value = false
})

watch(open, (value) => {
  if (import.meta.client) document.body.style.overflow = value ? 'hidden' : ''
})

const closeMenu = () => { open.value = false }

const isActive = (to: string) => to === '/' ? route.path === '/' && !route.hash : route.path === to
const { data: studioVisibility } = useStudioContent()
const visibleLinks = computed(() => navLinks.filter(link => !studioVisibility.value?.hiddenPages?.includes(link.to)))
</script>

<template>
  <header @keydown.esc="closeMenu" class="header" :class="{ 'is-scrolled': scrolled || open, 'is-open': open }">
    <div class="header__inner container">
      <NuxtLink to="/" class="logo" aria-label="Accueil NINO ARANGIO" @click="closeMenu">
        <img src="/images/logo-nino-navigation.svg" alt="NINO ARANGIO – DJ &amp; producteur" width="220" height="75" class="logo__image" fetchpriority="low" decoding="async">
      </NuxtLink>

      <nav class="nav" aria-label="Navigation principale">
        <NuxtLink
          v-for="link in visibleLinks"
          :key="link.to"
          :to="link.to"
          class="nav__link"
          :class="{ 'is-active': isActive(link.to) }"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <NuxtLink v-if="!studioVisibility?.hiddenPages?.includes('/reserver')" to="/reserver" class="btn header__cta">Réserver</NuxtLink>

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
            v-for="(link, i) in visibleLinks"
            :key="link.to"
            :to="link.to"
            class="menu__link display"
            :aria-current="isActive(link.to) ? 'page' : undefined"
            @click="closeMenu"
            :style="{ '--i': i }"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
        <NuxtLink v-if="!studioVisibility?.hiddenPages?.includes('/reserver')" to="/reserver" class="btn btn--solid menu__cta" @click="closeMenu">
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
  background: rgba(0, 0, 0, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom-color: var(--line-soft);
}

.header__inner {
  height: 88px;
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.5vw, 32px);
}

.logo {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  min-height: 44px;
}
.logo__image {
  display: block;
  width: 150px;
  height: auto;
  aspect-ratio: 220 / 75;
  object-fit: contain;
}

.nav {
  display: flex;
  gap: clamp(12px, 1.7vw, 26px);
  margin-left: auto;
}

.nav__link {
  position: relative;
  font-size: 0.7rem;
  font-weight: 400;
  letter-spacing: 0.12em;
  font-family: var(--font-ui);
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

.header.is-open {
  background: #000000;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.menu {
  position: fixed;
  inset: 88px 0 0;
  background: #000000;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 28px;
  padding: 32px var(--gutter) max(32px, env(safe-area-inset-bottom));
  overflow-y: auto;
  overscroll-behavior: contain;
}

.menu__nav {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.menu__link {
  font-size: clamp(1.65rem, 6vw, 2.1rem);
  line-height: 1.25;
  padding: 14px 0;
  border-bottom: 1px solid var(--line-soft);
  opacity: 0;
  transform: translateY(8px);
  animation: menu-in 0.45s var(--ease) forwards;
  animation-delay: calc(var(--i) * 45ms);
}

.menu__link[aria-current='page'] {
  color: var(--gold-light);
}

.menu__cta {
  align-self: flex-start;
  max-width: 100%;
  min-height: 48px;
  padding: 12px 18px;
  font-size: 0.7rem;
  letter-spacing: 0.15em;
}

@media (prefers-reduced-motion: reduce) {
  .menu__link { animation: none; opacity: 1; transform: none; }
  .menu-enter-active, .menu-leave-active { transition: none; }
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

@media (max-width: 1080px) {
  .logo__image { width: 125px; }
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
    height: calc(100dvh - 76px);
    box-sizing: border-box;
  }
}

/* Mobile: reserve the right edge for the menu, independently of the CTA. */
@media (max-width: 720px) {
  .header__inner {
    display: grid;
    grid-template-columns: minmax(0,1fr) auto 44px;
    column-gap: 10px;
    padding-inline: clamp(12px, 5vw, 24px);
  }
  .logo { grid-column:1; min-width:0; justify-self:start; }
  .logo__image { width:125px; max-width:100%; }
  .header__cta.btn {
    grid-column:2;
    display:inline-flex !important;
    justify-self:end;
    margin:0 !important;
    width:auto !important;
    min-width:0 !important;
    min-height:44px !important;
    height:44px !important;
    padding:0 10px !important;
    border:0 !important;
    border-radius:0 !important;
    background:transparent !important;
    color:#dbb87e !important;
    font-size:11px !important;
    font-weight:500;
    letter-spacing:.075em !important;
    white-space:nowrap;
    line-height:1.2;
    text-decoration:underline;
    text-decoration-color:rgba(219,184,126,.65);
    text-underline-offset:6px;
  }
  .header__cta.btn:hover, .header__cta.btn:active { color:#fff !important; }
  .burger { grid-column:3; justify-self:end; margin:0 !important; width:44px; height:44px; }
}
</style>
