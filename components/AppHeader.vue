<!--
  Composant Header de l'application
  
  Affiche :
  - Le nom de l'application : "Contentieux SIDO – CXS"
  - Un badge indiquant l'environnement (DEV, REC, PROD)
  
  L'environnement est détecté automatiquement via le hostname :
  - *dev* ou localhost → DEV
  - *rec* → REC
  - Autre → PROD
  
  Utilise les composants Lucie : LcPill, LcIcon
-->

<template>
  <header class="app-header flex flex--justify-between flex--align-center">
    <!-- Logo et titre de l'application -->
    <div class="flex flex--align-center">
      <LcIcon
        id="app-logo"
        name="briefcase"
        color="white"
        size="large"
        class="mr--small"
      />
      <h1 class="app-header__title">
        {{ appName }}
      </h1>
    </div>

    <!-- Badge environnement avec LcPill -->
    <LcPill
      id="env-badge"
      :variant="environmentVariant"
      size="small"
      class="app-header__env-pill"
    >
      <LcIcon
        :id="`env-icon-${environment}`"
        :name="environmentIcon"
        size="small"
        class="mr--micro"
      />
      {{ environment }}
    </LcPill>
  </header>
</template>

<script setup lang="ts">
import { LcPill, LcIcon } from "@projetlucie/lc-front-components";
import { COLOR_ENUM } from "@projetlucie/lc-front-components/global";

/**
 * Détecte l'environnement à partir du hostname
 * - localhost ou *dev* → DEV
 * - *rec* → REC
 * - Autre → PROD
 */
function detectEnvironment(): string {
  // Côté serveur, retourner DEV par défaut
  if (typeof window === "undefined") {
    return "DEV";
  }

  const hostname = window.location.hostname.toLowerCase();

  if (hostname === "localhost" || hostname.includes("dev")) {
    return "DEV";
  }

  if (hostname.includes("rec")) {
    return "REC";
  }

  return "PROD";
}

// Configuration de l'application
const config = useRuntimeConfig();
const appName = config.public.appName || "Contentieux SIDO – CXS";

// Détection de l'environnement
const environment = ref("DEV");

// Variante de couleur du pill selon l'environnement
const environmentVariant = computed(() => {
  switch (environment.value) {
    case "DEV":
      return COLOR_ENUM.WARNING;
    case "REC":
      return COLOR_ENUM.INFO;
    case "PROD":
      return COLOR_ENUM.SUCCESS;
    default:
      return COLOR_ENUM.NEUTRAL;
  }
});

// Icône selon l'environnement
const environmentIcon = computed(() => {
  switch (environment.value) {
    case "DEV":
      return "code";
    case "REC":
      return "check-circle";
    case "PROD":
      return "shield";
    default:
      return COLOR_ENUM.INFO;
  }
});

onMounted(() => {
  environment.value = detectEnvironment();
});
</script>

<style scoped>
.app-header__env-pill {
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
</style>
