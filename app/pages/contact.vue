<script setup lang="ts">
// Ancienne page contact : redirection permanente vers la réservation ou l'agenda, dans la langue courante.
const route = useRoute()
const localePath = useLocalePath()
const target = route.query.prestation || route.query.date || route.hash === '#reservation' ? '/reserver' : '/agenda'
await navigateTo(localePath({ path: target, query: route.query, hash: route.hash }), { redirectCode: 301 })
</script>
<template><div /></template>
