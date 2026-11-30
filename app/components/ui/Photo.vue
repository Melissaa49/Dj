<script setup lang="ts">
// Image responsive servie par le CDN d'Unsplash (ou une image locale de /public).
// Pour une photo locale, passer src="/images/xxx.webp" : le srcset est alors ignoré.
const props = withDefaults(defineProps<{
  src: string
  alt: string
  sizes?: string
  widths?: number[]
  loading?: 'lazy' | 'eager'
  fetchpriority?: 'high' | 'low' | 'auto'
}>(), {
  sizes: '100vw',
  widths: () => [640, 960, 1280, 1920, 2560],
  loading: 'lazy',
  fetchpriority: 'auto'
})

const isRemote = computed(() => props.src.startsWith('http'))

const url = (w: number) => `${props.src}?auto=format&fit=crop&w=${w}&q=75`

const srcset = computed(() => isRemote.value ? props.widths.map(w => `${url(w)} ${w}w`).join(', ') : undefined)
const fallback = computed(() => isRemote.value ? url(props.widths[Math.floor(props.widths.length / 2)] ?? 1280) : props.src)
</script>

<template>
  <img
    :src="fallback"
    :srcset="srcset"
    :sizes="isRemote ? sizes : undefined"
    :alt="alt"
    :loading="loading"
    :fetchpriority="fetchpriority"
    decoding="async"
  >
</template>
