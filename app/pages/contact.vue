<script setup lang="ts">
const route = useRoute()
await navigateTo({ path: route.query.prestation || route.query.date || route.hash === '#reservation' ? '/reserver' : '/agenda', query: route.query, hash: route.hash }, { redirectCode: 301 })
</script>
<template><div /></template>
