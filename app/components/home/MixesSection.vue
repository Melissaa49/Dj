<script setup lang="ts">
import { Play, Pause, Youtube, Music2, AudioLines, Cloud, Volume2, VolumeX } from 'lucide-vue-next'
import { mixes, site } from '~/data/site'

const platforms = [
  { name: 'YouTube', url: site.youtube, icon: Youtube },
  { name: 'Apple Music', url: site.appleMusic, icon: Music2 },
  { name: 'Spotify', url: site.spotify, icon: AudioLines },
  { name: 'SoundCloud', url: site.soundcloud, icon: Cloud }
]
const audio = ref<HTMLAudioElement | null>(null)
const selected = ref(-1)
const playing = ref(false)
const elapsed = ref(0)
const duration = ref(0)
const muted = ref(false)
const error = ref('')
let requestId = 0
const format = (value: number) => {
  const seconds = Math.floor(Number.isFinite(value) ? Math.max(0, value) : 0)
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
}
async function toggle(index: number) {
  const player = audio.value
  const track = mixes[index]
  if (!player || !track) return
  const id = ++requestId
  error.value = ''
  if (selected.value === index && !player.paused) { player.pause(); return }
  if (selected.value !== index) {
    player.pause()
    selected.value = index
    elapsed.value = 0
    duration.value = 0
    player.src = track.src
  }
  try { await player.play() }
  catch { if (id === requestId) { playing.value = false; error.value = 'Lecture indisponible. Veuillez réessayer.' } }
}
function sync() {
  const player = audio.value
  if (!player) return
  elapsed.value = player.currentTime || 0
  duration.value = Number.isFinite(player.duration) ? player.duration : 0
}
function seek(event: Event) {
  const player = audio.value
  if (player && duration.value > 0) player.currentTime = Number((event.target as HTMLInputElement).value)
}
function toggleMute() {
  muted.value = !muted.value
  if (audio.value) audio.value.muted = muted.value
}
onBeforeUnmount(() => { ++requestId; audio.value?.pause() })
</script>

<template>
  <section id="mixes" class="mixes section" aria-labelledby="mixes-title">
    <div class="mixes__inner container">
      <header class="mixes__head">
        <span class="eyebrow">Discographie</span>
        <h2 id="mixes-title" class="display title-lg">Productions &amp; DJ sets</h2>
        <p class="lead">Découvrez les productions de NINO ARANGIO et plongez dans son univers house, afro et techno. Écoutez ses morceaux directement ici.</p>
        <div class="platforms">
          <span class="eyebrow">Écouter sur</span>
          <div class="platforms__links">
            <a v-for="platform in platforms" :key="platform.name" :href="platform.url" target="_blank" rel="noopener noreferrer" :aria-label="'Écouter sur ' + platform.name + ' (nouvel onglet)'" :title="platform.name">
              <component :is="platform.icon" :size="20" :stroke-width="1.5" aria-hidden="true" />
              <span>{{ platform.name }}</span>
            </a>
          </div>
        </div>
      </header>
      <div class="mixes__list">
        <audio ref="audio" preload="none" @play="playing = true" @pause="playing = false" @ended="playing = false" @timeupdate="sync" @loadedmetadata="sync" @durationchange="sync" />
        <article v-for="(mix, i) in mixes" :key="mix.src" class="track" :class="{ 'track--active': selected === i }">
          <button class="track__play" type="button" :aria-label="(selected === i && playing ? 'Mettre en pause ' : 'Écouter ') + mix.title" @click="toggle(i)">
            <Pause v-if="selected === i && playing" :size="19" aria-hidden="true" />
            <Play v-else :size="19" aria-hidden="true" />
          </button>
          <div class="track__info">
            <h3>{{ mix.title }}</h3>
            <span class="track__genre">{{ mix.subtitle }}</span>
            <div v-if="selected === i" class="track__progress">
              <input type="range" min="0" :max="duration || 1" step="0.1" :value="elapsed" :disabled="!duration" :aria-label="'Progression de ' + mix.title" @input="seek">
              <span>{{ format(elapsed) }}</span>
              <button type="button" class="track__mute" :aria-label="muted ? 'Rétablir le son' : 'Couper le son'" @click="toggleMute"><VolumeX v-if="muted" :size="18" aria-hidden="true" /><Volume2 v-else :size="18" aria-hidden="true" /></button>
            </div>
          </div>
          <span class="track__duration">{{ selected === i && duration ? format(duration) : mix.duration }}</span>
        </article>
        <p v-if="error" role="alert" class="track__error">{{ error }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mixes__inner { display:grid; grid-template-columns:minmax(0,.85fr) minmax(0,1.5fr); gap:clamp(20px,4vw,48px); align-items:center; }
.mixes__head { display:grid; gap:12px; }
.mixes__head .lead { margin:0; }
.platforms { display:grid; gap:12px; margin-top:8px; }
.platforms__links { display:flex; flex-wrap:wrap; gap:12px; }
.platforms__links a { display:inline-flex; align-items:center; gap:7px; min-height:44px; color:var(--gold); font-family:var(--font-ui); font-size:.72rem; }
.platforms__links a:hover { color:#fff; }
.mixes__list { min-width:0; }
.track { display:grid; grid-template-columns:44px minmax(0,1fr) auto; align-items:center; gap:16px; padding:14px 0; border-bottom:1px solid var(--line); }
.track__play { width:44px; height:44px; display:grid; place-items:center; border:1px solid var(--gold); border-radius:50%; color:var(--gold); background:transparent; }
.track__play:hover,.track--active .track__play { background:var(--gold); color:#000; }
.track__info { min-width:0; }
.track__info h3 { font-family:var(--font-display); font-size:clamp(1rem,1.5vw,1.25rem); line-height:1.35; font-weight:500; margin:0 0 3px; overflow-wrap:anywhere; }
.track__genre,.track__duration { font-size:.8rem; color:var(--muted); }
.track__duration { font-variant-numeric:tabular-nums; }
.track__progress { display:flex; align-items:center; gap:8px; margin-top:8px; }
.track__progress input { flex:1; min-width:0; accent-color:#dbb87e; }
.track__progress span { font-size:.75rem; color:var(--muted); }
.track__mute { display:grid; place-items:center; min-height:44px; min-width:44px; background:none; border:0; color:var(--gold); }
.track__error { color:#fff; font-size:.85rem; }
@media(max-width:900px){.mixes__inner{grid-template-columns:1fr}}
@media(max-width:480px){.track{gap:10px;padding:16px 0}.platforms__links{gap:8px 14px}}
</style>
