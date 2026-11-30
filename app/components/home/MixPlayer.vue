<script setup lang="ts">
import { Pause, Play } from 'lucide-vue-next'

const props = defineProps<{
  title: string
  subtitle: string
  duration: string
  src: string
  cover: string
  artist: string
}>()

const emit = defineEmits<{ play: [audio: HTMLAudioElement] }>()

const audio = ref<HTMLAudioElement | null>(null)
const playing = ref(false)
const current = ref(0)
const total = ref(0)
const unavailable = ref(false)

// Forme d'onde décorative, stable pour chaque titre (même rendu serveur / client).
const bars = computed(() => {
  let seed = [...props.title].reduce((acc, c) => acc + c.charCodeAt(0), 0)
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  return Array.from({ length: 90 }, (_, i) => {
    const envelope = 0.45 + 0.55 * Math.sin((i / 90) * Math.PI)
    return Math.round((0.18 + rand() * 0.82) * envelope * 100)
  })
})

const progress = computed(() => (total.value ? current.value / total.value : 0))

const format = (s: number) => {
  if (!Number.isFinite(s) || s <= 0) return '0:00'
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

const toggle = async () => {
  const el = audio.value
  if (!el || unavailable.value) return
  if (el.paused) {
    try {
      emit('play', el)
      await el.play()
    } catch {
      unavailable.value = true
    }
  } else {
    el.pause()
  }
}

const seek = (event: MouseEvent) => {
  const el = audio.value
  if (!el || !total.value) return
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  el.currentTime = ((event.clientX - rect.left) / rect.width) * total.value
}

const seekKey = (event: KeyboardEvent) => {
  const el = audio.value
  if (!el || !total.value) return
  if (event.key === 'ArrowRight') el.currentTime = Math.min(total.value, el.currentTime + 10)
  if (event.key === 'ArrowLeft') el.currentTime = Math.max(0, el.currentTime - 10)
}
</script>

<template>
  <div class="player" :class="{ 'is-playing': playing }">
    <div class="player__cover">
      <UiPhoto :src="cover" :alt="$t('mixes.cover', { title })" sizes="110px" :widths="[220, 330]" />
    </div>

    <button
      class="player__btn"
      type="button"
      :aria-label="playing ? $t('mixes.pause', { title }) : $t('mixes.play', { title })"
      :disabled="unavailable"
      @click="toggle"
    >
      <Pause v-if="playing" :size="18" :stroke-width="1.5" />
      <Play v-else :size="18" :stroke-width="1.5" class="player__play-icon" />
    </button>

    <div class="player__body">
      <div class="player__meta">
        <div>
          <p class="player__title">{{ title }}</p>
          <p class="player__sub">{{ artist }} — {{ subtitle }}</p>
        </div>
        <span class="player__time">
          <template v-if="unavailable">{{ $t('mixes.soon') }}</template>
          <template v-else-if="playing || current > 0">{{ format(current) }} / {{ total ? format(total) : duration }}</template>
          <template v-else>{{ duration }}</template>
        </span>
      </div>

      <div
        class="wave"
        role="slider"
        tabindex="0"
        :aria-label="$t('mixes.progress', { title })"
        aria-valuemin="0"
        :aria-valuemax="Math.round(total)"
        :aria-valuenow="Math.round(current)"
        @click="seek"
        @keydown="seekKey"
      >
        <span
          v-for="(h, i) in bars"
          :key="i"
          class="wave__bar"
          :class="{ 'is-past': i / bars.length < progress }"
          :style="{ height: `${h}%` }"
        />
      </div>
    </div>

    <audio
      ref="audio"
      :src="src"
      preload="none"
      @play="playing = true"
      @pause="playing = false"
      @ended="playing = false; current = 0"
      @timeupdate="current = audio?.currentTime ?? 0"
      @loadedmetadata="total = audio?.duration ?? 0"
      @error="unavailable = true; playing = false"
    />
  </div>
</template>

<style scoped>
.player {
  display: grid;
  grid-template-columns: 110px auto 1fr;
  align-items: center;
  gap: 24px;
  padding: 14px 28px 14px 14px;
  border: 1px solid var(--line);
  background: rgba(20, 16, 12, 0.6);
  transition: border-color 0.4s var(--ease), background 0.4s var(--ease);
}

.player:hover,
.player.is-playing {
  border-color: rgba(201, 162, 122, 0.6);
  background: var(--surface);
}

.player__cover img {
  width: 110px;
  height: 80px;
  object-fit: cover;
  filter: var(--photo-filter);
}

.player__btn {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 0;
  background: var(--cream);
  color: var(--bg);
  display: grid;
  place-items: center;
  transition: transform 0.3s var(--ease), background 0.3s;
}

.player__btn:hover:not(:disabled) {
  transform: scale(1.06);
  background: var(--gold-light);
}

.player__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.player__play-icon {
  margin-left: 3px;
}

.player__body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.player__meta {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.player__title {
  margin: 0;
  font-family: var(--font-display);
  font-style: italic;
  font-size: 1.45rem;
  line-height: 1.1;
  color: var(--cream);
}

.player__sub {
  margin: 4px 0 0;
  font-size: 0.62rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--muted);
}

.player__time {
  font-size: 0.78rem;
  color: var(--muted);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.wave {
  height: 34px;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 2px;
  overflow: hidden;
  cursor: pointer;
}

.wave__bar {
  flex: 1 1 0;
  min-width: 0;
  background: rgba(201, 162, 122, 0.35);
  transition: background 0.2s;
}

.wave__bar.is-past {
  background: var(--gold-light);
}

@media (max-width: 640px) {
  .player {
    grid-template-columns: 72px auto 1fr;
    gap: 14px;
    padding: 10px 14px 10px 10px;
  }

  .player__cover img {
    width: 72px;
    height: 72px;
  }

  .player__btn {
    width: 44px;
    height: 44px;
  }

  .player__meta {
    flex-direction: column;
    gap: 4px;
  }

  .player__title {
    font-size: 1.15rem;
  }

  .wave {
    height: 24px;
    gap: 1px;
  }
}
</style>
