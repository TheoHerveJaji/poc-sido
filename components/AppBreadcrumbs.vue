<!--
  Composant Breadcrumbs (Fil d'Ariane)
  
  Génère automatiquement le fil d'Ariane basé sur la route actuelle.
  
  Exemples de rendu :
  - /                                    → Dossiers
  - /dossiers/123456789/1                → Dossiers > Dossier 123456789
  - /dossiers/123456789/1 (avec échéancier sélectionné) 
                                         → Dossiers > Dossier 123456789 > Échéancier 1
  
  Utilise les composants Lucie : LcIcon
-->

<template>
  <nav
    class="app-breadcrumbs flex flex--align-center gap--micro"
    aria-label="Fil d'Ariane"
  >
    <template v-for="(item, index) in breadcrumbs" :key="index">
      <!-- Séparateur (sauf pour le premier élément) -->
      <LcIcon
        v-if="index > 0"
        :id="`breadcrumb-separator-${index}`"
        name="chevron-right"
        size="small"
        color="neutral-800"
        class="mx--micro flex flex--align-center"
      />

      <!-- Élément du fil d'Ariane -->
      <div class="flex flex--align-center gap--micro">
        <!-- Lien cliquable si ce n'est pas le dernier élément -->
        <NuxtLink
          v-if="item.to && index < breadcrumbs.length - 1"
          :to="item.to"
          class="app-breadcrumbs__link flex flex--align-center"
        >
          <LcIcon
            v-if="item.icon"
            :id="`breadcrumb-icon-${index}`"
            :name="item.icon"
            size="small"
            class="mr--micro"
          />
          {{ item.label }}
        </NuxtLink>

        <!-- Texte simple pour le dernier élément (page courante) -->
        <span v-else class="app-breadcrumbs__current flex flex--align-center">
          <LcIcon
            v-if="item.icon"
            :id="`breadcrumb-icon-current-${index}`"
            :name="item.icon"
            size="small"
            color="neutral-700"
            class="mr--micro"
          />
          {{ item.label }}
        </span>
      </div>
    </template>
  </nav>
</template>

<script setup lang="ts">
import { LcIcon } from "@projetlucie/lc-front-components";

/**
 * Interface pour un élément du fil d'Ariane
 */
interface BreadcrumbItem {
  label: string;
  to?: string;
  icon?: string;
}

const route = useRoute();

/**
 * Génère le fil d'Ariane basé sur la route actuelle
 */
const breadcrumbs = computed<BreadcrumbItem[]>(() => {
  const items: BreadcrumbItem[] = [];

  // Premier élément : toujours "Dossiers" pointant vers l'accueil
  items.push({
    label: "Dossiers",
    to: "/",
    icon: "folder",
  });

  // Si on est sur une page de détail de dossier
  const siren = route.params.siren as string;
  const numeroProcedure = route.params.numeroProcedure as string;

  if (siren && numeroProcedure) {
    items.push({
      label: `Dossier ${siren} - Procédure ${numeroProcedure}`,
      to: `/dossiers/${siren}/${numeroProcedure}`,
      icon: "file-text",
    });
  }

  // Si un échéancier est sélectionné (passé via query param)
  const noEchr = route.query.echeancier as string;
  if (noEchr) {
    items.push({
      label: `Échéancier ${noEchr}`,
      icon: "calendar",
    });
  }

  return items;
});
</script>

<style scoped>
/* Les styles de base du breadcrumb sont définis dans main.css */
/* Les classes flex et margin utilisent lc-front-components */
</style>
