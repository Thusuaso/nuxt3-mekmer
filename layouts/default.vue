<script setup lang="ts">
// Tüm sayfayı kapsayan tek scroll-reveal gözlemcisi.
// `.rev` sınıfı olan her eleman kendiliğinden animasyonlanır.
useScrollReveal()
</script>

<template>
  <div>
    <SiteCursorDot />
    <SiteNavbar />

    <main>
      <slot />
    </main>

    <SiteFooter />
  </div>
</template>
