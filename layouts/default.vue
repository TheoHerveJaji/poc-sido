<!--
  Layout principal de l'application
  
  Structure :
  - Header avec nom de l'application et badge environnement
  - Contenu principal avec breadcrumbs et slot pour les pages
-->

<template>
  <div class="app-container">
    <!-- Header de l'application -->
    <AppHeader />

    <!-- Contenu principal -->
    <main class="app-main">
      <!-- Breadcrumbs (navigation fil d'Ariane) -->
      <AppBreadcrumbs />

      <!-- Slot pour le contenu des pages -->
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
// Le layout utilise les composants AppHeader et AppBreadcrumbs
// qui sont auto-importés par Nuxt depuis le dossier components/
</script>

<style scoped>
/* Les styles sont définis dans assets/css/main.css */
</style>
