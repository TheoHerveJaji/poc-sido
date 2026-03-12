<!--
  Page d'accueil - Liste des dossiers contentieux
  
  Route : /
  
  Fonctionnalités :
  - Table lc-table avec pagination serveur
  - Tri sur les colonnes
  - Recherche par SIREN
  - Clic sur une ligne → navigation vers le détail
-->

<template>
  <div>
    <!-- Titre de la page -->
    <section class="page-section">
      <h2 class="page-section__title">Liste des dossiers contentieux</h2>

      <!-- Barre de recherche avec composants Lucie -->
      <div class="search-bar flex gap--small flex--align-center">
        <LcInput
          id="search-siren"
          :model-value="searchSiren"
          type="text"
          placeholder="Rechercher par SIREN..."
          :maxlength="11"
          icon-left="search"
          @update:model-value="searchSiren = $event"
          @keyup.enter="handleSearch"
        />
        <LcButton
          id="btn-search"
          variant="primary"
          icon-left="search"
          role="button"
          @click="handleSearch"
        >
          Rechercher
        </LcButton>
        <LcButton
          v-if="searchSiren"
          id="btn-clear"
          variant="secondary"
          icon-left="x"
          role="button"
          @click="handleClearSearch"
        >
          Effacer
        </LcButton>
      </div>

      <!-- État de chargement -->
      <div
        v-if="pending"
        class="loading-state flex flex--column flex--align-center text--center"
      >
        <LcLoader id="loader-dossiers" size="medium" />
        <p class="mt--regular">Chargement des dossiers...</p>
      </div>

      <!-- Message d'erreur -->
      <div
        v-else-if="error"
        class="error-state flex flex--column flex--align-center text--center"
      >
        <LcIcon
          id="icon-error"
          name="alert-circle"
          color="danger-500"
          size="large"
        />
        <p class="mt--regular">
          Une erreur est survenue lors du chargement des dossiers.
        </p>
        <LcButton
          id="btn-retry"
          variant="primary"
          icon-left="refresh-cw"
          class="mt--regular"
          role="button"
          @click="refresh"
        >
          Réessayer
        </LcButton>
      </div>

      <!-- Table des dossiers -->
      <div v-else class="table-container">
        <!-- État vide -->
        <div
          v-if="!dossiers?.data?.length"
          class="empty-state flex flex--column flex--align-center text--center"
        >
          <LcIcon
            id="icon-empty"
            name="inbox"
            color="neutral-400"
            size="large"
          />
          <p class="mt--regular">Aucun dossier trouvé.</p>
        </div>

        <!-- Table lc-table -->
        <LcTable
          v-else
          id="dossiers-table"
          :model-value="selectedDossierArray"
          @update:model-value="handleModelValueUpdate"
          :current-page="currentPage"
          :items="dossiers.data"
          :headers="headers"
          :rows-per-page="rowsPerPage"
          :sort-by="sortBy"
          :sort-type="sortType"
          :is-pagination="true"
          :handle-pagination="true"
          :total-items-length="dossiers.total"
          :is-line-clickable="true"
          :has-border="true"
          :has-header-radius="true"
          :can-select-page-length="true"
          no-result-message="Aucun dossier contentieux trouvé"
          @update:current-page="handlePageChange"
          @line-clicked="handleRowClick"
        >
          <!-- Slot pour le filtre de recherche intégré dans la table -->
          <template #filters>
            <div v-if="appliedSiren" class="mb--regular">
              <LcPill id="filter-siren" :variant="COLOR_ENUM.INFO" size="small">
                SIREN : {{ appliedSiren }}
                <LcIcon
                  id="icon-remove-filter"
                  name="x"
                  size="small"
                  class="ml--micro cursor-pointer"
                  @click="handleClearSearch"
                />
              </LcPill>
            </div>
          </template>

          <!-- Template pour le SIREN (formaté avec style monospace) -->
          <template #SIREN="{ data }">
            <span class="font-mono text--semibold">{{
              formatSiren(data)
            }}</span>
          </template>

          <!-- Template pour le type de procédure avec LcPill -->
          <template #TYPE_PROCEDURE="{ data }">
            <LcPill
              v-if="data"
              id="pill-type-procedure"
              :variant="COLOR_ENUM.INFO"
              size="small"
            >
              {{ formatTypeProcedure(data) }}
            </LcPill>
            <LcIcon v-else id="icon-no-type" name="minus" color="neutral-400" />
          </template>

          <!-- Template pour le solde (formaté en euros) -->
          <template #SOLDE="{ data }">
            <div
              class="text--right text--semibold"
              :class="{ 'text--danger': data && data < 0 }"
            >
              {{ formatCurrency(data) }}
            </div>
          </template>

          <!-- Template pour la date de mise à jour -->
          <template #DMAJ_PCTX="{ data }">
            <span v-if="data">{{ formatDate(data) }}</span>
            <LcIcon v-else id="icon-no-date" name="minus" color="neutral-400" />
          </template>

          <!-- Message si aucun résultat -->
          <template #no-result>
            <div
              class="empty-state flex flex--column flex--align-center text--center"
            >
              <LcIcon
                id="icon-no-result"
                name="search"
                color="neutral-400"
                size="large"
              />
              <p class="mt--regular">
                Aucun dossier ne correspond à votre recherche.
              </p>
            </div>
          </template>
        </LcTable>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import {
  LcTable,
  LcButton,
  LcIcon,
  LcPill,
  LcLoader,
  LcInput,
} from "@projetlucie/lc-front-components";
import { COLOR_ENUM } from "@projetlucie/lc-front-components/global";
import type {
  DossierContentieux,
  ApiPaginatedResponse,
} from "~/types/database";
import { DOSSIERS_HEADERS } from "~/types/table-headers";
import {
  formatDate,
  formatCurrency,
  formatSiren,
  formatTypeProcedure,
} from "~/utils/formatters";

// ============================================
// État réactif
// ============================================

/** Dossier sélectionné dans la table */
const selectedDossier = ref<DossierContentieux | null>(null);

/** Computed pour le model-value de la table */
const selectedDossierArray = computed(() =>
  selectedDossier.value ? [selectedDossier.value] : [],
);

/** Page actuelle (1-indexed) */
const currentPage = ref(1);

/** Nombre de lignes par page */
const rowsPerPage = ref(20);

/** Colonne de tri */
const sortBy = ref(["SIREN"]);

/** Direction du tri */
const sortType = ref<("asc" | "desc")[]>(["asc"]);

/** Valeur de recherche SIREN */
const searchSiren = ref("");

/** SIREN appliqué (pour la requête API) */
const appliedSiren = ref("");

// ============================================
// Configuration
// ============================================

/** Headers de la table */
const headers = DOSSIERS_HEADERS;

// ============================================
// Récupération des données
// ============================================

/**
 * Requête API pour récupérer les dossiers
 * Utilise useFetch avec des paramètres réactifs
 */
const {
  data: dossiers,
  pending,
  error,
  refresh,
} = await useFetch<ApiPaginatedResponse<DossierContentieux>>("/api/dossiers", {
  query: computed(() => ({
    page: currentPage.value,
    limit: rowsPerPage.value,
    sortBy: sortBy.value?.[0] ?? "SIREN",
    sortType: sortType.value?.[0] ?? "asc",
    siren: appliedSiren.value || undefined,
  })),
  watch: [currentPage, sortBy, sortType, appliedSiren],
});

// ============================================
// Gestionnaires d'événements
// ============================================

/**
 * Gère la mise à jour de la sélection dans la table
 */
function handleModelValueUpdate(val: DossierContentieux[] | null): void {
  selectedDossier.value = val?.[0] ?? null;
}

/**
 * Gère le changement de page
 */
function handlePageChange(page: number): void {
  currentPage.value = page;
}

/**
 * Gère la recherche par SIREN
 */
function handleSearch(): void {
  // Supprime tous les espaces du SIREN (pas seulement trim)
  appliedSiren.value = searchSiren.value.replace(/\s/g, "");
  currentPage.value = 1;
}

/**
 * Efface la recherche
 */
function handleClearSearch(): void {
  searchSiren.value = "";
  appliedSiren.value = "";
  currentPage.value = 1;
}

/**
 * Gère le clic sur une ligne → navigation vers le détail
 */
function handleRowClick(dossier: DossierContentieux): void {
  navigateTo(`/dossiers/${dossier.SIREN}/${dossier.NUMERO_PROCEDURE}`);
}

// ============================================
// Métadonnées de la page
// ============================================

useHead({
  title: "Dossiers contentieux - Contentieux SIDO – CXS",
});
</script>

<style lang="scss">
/* Styles spécifiques à cette page si nécessaire */

.vue3-easy-data-table {
  padding: 8px;
}

.vue3-easy-data-table__main {
  min-height: 100% !important;
}
</style>
