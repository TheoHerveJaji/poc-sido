<!--
  Page de détail d'un dossier contentieux
  
  Route : /dossiers/:siren/:numeroProcedure
  
  Affiche :
  - Les informations du dossier
  - La liste des échéanciers
  - L'historique des échéances (quand un échéancier est sélectionné)
  - Une modal de détail pour chaque échéance
-->

<template>
  <div>
    <!-- ========================================
         Section 1 : Informations du dossier
         ======================================== -->
    <section class="page-section">
      <div class="page-section__header flex flex--justify-between mb--regular">
        <h2 class="page-section__title">
          Dossier {{ formatSiren(siren) }} - Procédure {{ numeroProcedure }}
        </h2>
        <LcButton
          id="btn-back"
          variant="secondary"
          icon-left="arrow-left"
          size="small"
          role="button"
          @click="navigateTo('/')"
        >
          Retour à la liste
        </LcButton>
      </div>

      <!-- Chargement -->
      <div
        v-if="dossierPending"
        class="loading-state flex flex--column flex--align-center text--center"
      >
        <LcLoader id="loader-dossier" size="medium" />
        <p class="mt--regular">Chargement du dossier...</p>
      </div>

      <!-- Erreur -->
      <div
        v-else-if="dossierError"
        class="error-state flex flex--column flex--align-center text--center"
      >
        <LcIcon
          id="icon-error"
          name="alert-circle"
          color="danger-500"
          size="large"
        />
        <p class="mt--regular">Impossible de charger le dossier.</p>
        <LcButton
          id="btn-back-error"
          variant="primary"
          icon-left="arrow-left"
          class="mt--regular"
          role="button"
          @click="navigateTo('/')"
        >
          Retour à la liste
        </LcButton>
      </div>

      <!-- Détails du dossier -->
      <div v-else-if="dossier" class="detail-grid">
        <div class="detail-item">
          <span class="detail-item__label">SIREN</span>
          <span class="detail-item__value font-mono">{{
            formatSiren(dossier.SIREN)
          }}</span>
        </div>

        <div class="detail-item">
          <span class="detail-item__label">N° Procédure</span>
          <span class="detail-item__value">{{ dossier.NUMERO_PROCEDURE }}</span>
        </div>

        <div class="detail-item">
          <span class="detail-item__label">Département</span>
          <span class="detail-item__value">{{
            dossier.DEPARTEMENT || "—"
          }}</span>
        </div>

        <div class="detail-item">
          <span class="detail-item__label">Type de procédure</span>
          <LcPill
            v-if="dossier.TYPE_PROCEDURE"
            :id="`pill-type-${dossier.TYPE_PROCEDURE}`"
            :variant="COLOR_ENUM.INFO"
            size="small"
          >
            {{ formatTypeProcedure(dossier.TYPE_PROCEDURE) }}
          </LcPill>
          <span v-else class="detail-item__value">—</span>
        </div>

        <div class="detail-item">
          <span class="detail-item__label">Solde</span>
          <span
            class="detail-item__value text--semibold"
            :class="{ 'text--danger': dossier.SOLDE && dossier.SOLDE < 0 }"
          >
            {{ formatCurrency(dossier.SOLDE) }}
          </span>
        </div>

        <div class="detail-item">
          <span class="detail-item__label">Solde Sigma migré</span>
          <span class="detail-item__value">{{
            formatCurrency(dossier.SOLDE_SIGMA_MIGRE)
          }}</span>
        </div>

        <div class="detail-item">
          <span class="detail-item__label">CCN</span>
          <span class="detail-item__value">{{ dossier.CCN || "—" }}</span>
        </div>

        <div class="detail-item">
          <span class="detail-item__label">Exercice min - max</span>
          <span class="detail-item__value">
            {{ dossier.EXERCICE_MINI || "?" }} T{{
              dossier.TRIMESTRE_MINI || "?"
            }}
            →
            {{ dossier.EXERCICE_MAX || "?" }} T{{
              dossier.TRIMESTRE_MAX || "?"
            }}
          </span>
        </div>

        <div class="detail-item">
          <span class="detail-item__label">Passage en pertes</span>
          <LcPill
            :id="`pill-pertes-${dossier.TOP_PERTES}`"
            :variant="
              dossier.TOP_PERTES === 'O'
                ? COLOR_ENUM.DANGER
                : COLOR_ENUM.SUCCESS
            "
            size="small"
          >
            {{ formatOuiNon(dossier.TOP_PERTES) }}
          </LcPill>
        </div>

        <div class="detail-item">
          <span class="detail-item__label">Dernière mise à jour</span>
          <span class="detail-item__value">{{
            formatDate(dossier.DMAJ_PCTX) || "—"
          }}</span>
        </div>

        <div class="detail-item">
          <span class="detail-item__label">Gestionnaire</span>
          <span class="detail-item__value">{{ dossier.UMAJ_PCTX || "—" }}</span>
        </div>
      </div>
    </section>

    <!-- ========================================
         Section 2 : Échéanciers
         ======================================== -->
    <section class="page-section">
      <h2 class="page-section__title flex flex--align-center">
        <LcIcon
          id="icon-echeanciers"
          name="calendar"
          color="primary-600"
          class="mr--small"
        />
        Échéanciers
      </h2>

      <!-- Chargement -->
      <div
        v-if="echeanciersPending"
        class="loading-state flex flex--column flex--align-center text--center"
      >
        <LcLoader id="loader-echeanciers" size="medium" />
        <p class="mt--regular">Chargement des échéanciers...</p>
      </div>

      <!-- État vide -->
      <div
        v-else-if="!echeanciers?.data?.length"
        class="empty-state flex flex--column flex--align-center text--center"
      >
        <LcIcon
          id="icon-no-echeancier"
          name="calendar-x"
          color="neutral-400"
          size="large"
        />
        <p class="mt--regular">Aucun échéancier pour ce dossier.</p>
      </div>

      <!-- Table des échéanciers -->
      <div v-else class="table-container">
        <LcTable
          id="echeanciers-table"
          :current-page="1"
          :items="echeanciers.data"
          :headers="echeancierHeaders"
          :rows-per-page="50"
          :is-pagination="false"
          :is-line-clickable="true"
          :has-border="true"
          :has-header-radius="true"
          no-result-message="Aucun échéancier trouvé"
          @line-clicked="handleEcheancierClick"
        >
          <!-- Template pour le type de procédure -->
          <template #TYPE_PROCEDURE="{ data }">
            <LcPill
              v-if="data"
              :id="`pill-ech-type-${data}`"
              :variant="COLOR_ENUM.INFO"
              size="small"
            >
              {{ formatTypeProcedure(data) }}
            </LcPill>
            <LcIcon
              v-else
              id="icon-no-type-ech"
              name="minus"
              color="neutral-400"
            />
          </template>

          <!-- Template pour les dates -->
          <template #DDEB_PCTX="{ data }">
            <span v-if="data">{{ formatDate(data) }}</span>
            <LcIcon v-else id="icon-no-ddeb" name="minus" color="neutral-400" />
          </template>

          <template #DATE_PLAN="{ data }">
            <span v-if="data">{{ formatDate(data) }}</span>
            <LcIcon v-else id="icon-no-plan" name="minus" color="neutral-400" />
          </template>

          <template #DATE_PREM_ECHC="{ data }">
            <span v-if="data">{{ formatDate(data) }}</span>
            <LcIcon v-else id="icon-no-prem" name="minus" color="neutral-400" />
          </template>

          <template #DATE_PRCH_ECHC="{ data }">
            <span v-if="data">{{ formatDate(data) }}</span>
            <LcIcon v-else id="icon-no-prch" name="minus" color="neutral-400" />
          </template>

          <!-- Template pour la périodicité -->
          <template #CODE_PDCI_ECHR="{ data }">
            <LcPill
              v-if="data"
              :id="`pill-periodicite-${data}`"
              :variant="COLOR_ENUM.NEUTRAL"
              size="small"
            >
              {{ formatPeriodicite(data) }}
            </LcPill>
            <LcIcon
              v-else
              id="icon-no-period"
              name="minus"
              color="neutral-400"
            />
          </template>

          <!-- Template pour la durée -->
          <template #DUREE_ECHR="{ data }">
            <span v-if="data" class="text--semibold">{{ data }} mois</span>
            <LcIcon
              v-else
              id="icon-no-duree"
              name="minus"
              color="neutral-400"
            />
          </template>
        </LcTable>
      </div>
    </section>

    <!-- ========================================
         Section 3 : Historique des échéances
         ======================================== -->
    <section v-if="selectedEcheancier" class="page-section">
      <h2 class="page-section__title flex flex--align-center">
        <LcIcon
          id="icon-historique"
          name="clock"
          color="primary-600"
          class="mr--small"
        />
        Historique des échéances - Échéancier N°
        {{ selectedEcheancier.NO_ECHR_PCTX }}
      </h2>

      <!-- Chargement -->
      <div
        v-if="echeancesPending"
        class="loading-state flex flex--column flex--align-center text--center"
      >
        <LcLoader id="loader-echeances" size="medium" />
        <p class="mt--regular">Chargement des échéances...</p>
      </div>

      <!-- État vide -->
      <div
        v-else-if="!echeances?.data?.length"
        class="empty-state flex flex--column flex--align-center text--center"
      >
        <LcIcon
          id="icon-no-echeance"
          name="file-x"
          color="neutral-400"
          size="large"
        />
        <p class="mt--regular">Aucune échéance pour cet échéancier.</p>
      </div>

      <!-- Table des échéances -->
      <div v-else class="table-container">
        <LcTable
          id="echeances-table"
          :current-page="1"
          :items="echeances.data"
          :headers="echeancesHeaders"
          :rows-per-page="50"
          :is-pagination="false"
          :is-line-clickable="true"
          :has-border="true"
          :has-header-radius="true"
          no-result-message="Aucune échéance trouvée"
          @line-clicked="handleEcheanceClick"
        >
          <!-- Template pour les dates -->
          <template #DATE_ECHC="{ data }">
            <span v-if="data">{{ formatDate(data) }}</span>
            <LcIcon
              v-else
              id="icon-no-date-echc"
              name="minus"
              color="neutral-400"
            />
          </template>

          <template #DATE_REGT="{ data }">
            <span v-if="data" class="text--success flex flex--align-center">
              <LcIcon
                id="icon-check-regt"
                name="check"
                color="success-500"
                size="small"
                class="mr--micro"
              />
              {{ formatDate(data) }}
            </span>
            <LcPill
              v-else
              id="pill-non-regle"
              :variant="COLOR_ENUM.WARNING"
              size="small"
            >
              Non réglé
            </LcPill>
          </template>

          <template #DCRE_ECHC_PCTX="{ data }">
            <span v-if="data">{{ formatDate(data) }}</span>
            <LcIcon v-else id="icon-no-dcre" name="minus" color="neutral-400" />
          </template>

          <template #DMAJ_ECHC_PCTX="{ data }">
            <span v-if="data">{{ formatDate(data) }}</span>
            <LcIcon v-else id="icon-no-dmaj" name="minus" color="neutral-400" />
          </template>

          <!-- Template pour le montant -->
          <template #MONT_ECHC="{ data }">
            <span class="text--right text--semibold">
              {{ formatCurrency(data) }}
            </span>
          </template>

          <!-- Template pour le top compta -->
          <template #TOP_COMPTA="{ data }">
            <LcPill
              :id="`pill-compta-${data}`"
              :variant="data === 'O' ? COLOR_ENUM.SUCCESS : COLOR_ENUM.NEUTRAL"
              size="small"
            >
              <LcIcon
                v-if="data === 'O'"
                id="icon-compta-check"
                name="check"
                size="small"
                class="mr--micro"
              />
              {{ formatOuiNon(data) }}
            </LcPill>
          </template>
        </LcTable>
      </div>
    </section>

    <!-- ========================================
         Modal de détail d'une échéance
         ======================================== -->
    <EcheanceDetailModal
      v-model="showEcheanceModal"
      :echeance="echeanceForModal"
    />
  </div>
</template>

<script setup lang="ts">
import {
  LcTable,
  LcButton,
  LcIcon,
  LcPill,
  LcLoader,
} from "@projetlucie/lc-front-components";
import { COLOR_ENUM } from "@projetlucie/lc-front-components/global";
import type {
  DossierContentieux,
  Echeancier,
  HistoriqueEcheance,
  ApiPaginatedResponse,
} from "~/types/database";
import { ECHEANCIERS_HEADERS, ECHEANCES_HEADERS } from "~/types/table-headers";
import {
  formatDate,
  formatCurrency,
  formatSiren,
  formatTypeProcedure,
  formatPeriodicite,
  formatOuiNon,
} from "~/utils/formatters";

// ============================================
// Paramètres de route
// ============================================

const route = useRoute();
const siren = route.params.siren as string;
const numeroProcedure = route.params.numeroProcedure as string;

// ============================================
// État réactif
// ============================================

/** Échéancier sélectionné */
const selectedEcheancier = ref<Echeancier | null>(null);

/** Échéance sélectionnée (pour la table) */
const selectedEcheance = ref<HistoriqueEcheance | null>(null);

/** Échéance à afficher dans la modal */
const echeanceForModal = ref<HistoriqueEcheance | null>(null);

/** État de la modal */
const showEcheanceModal = ref(false);

// ============================================
// Configuration
// ============================================

const echeancierHeaders = ECHEANCIERS_HEADERS;
const echeancesHeaders = ECHEANCES_HEADERS;

// ============================================
// Fonctions utilitaires
// ============================================

/**
 * Retourne la variante de couleur pour le type de procédure
 * Les variants disponibles sont : primary, success, danger, warning, info, neutral
 */
function getTypeProcedureVariant(
  type: string | null,
): "primary" | "success" | "danger" | "warning" | "info" | "neutral" {
  if (!type) return "neutral";
  const variants: Record<
    string,
    "primary" | "success" | "danger" | "warning" | "info" | "neutral"
  > = {
    A: "info", // Amiable
    C: "warning", // Contentieux
    J: "danger", // Judiciaire
    R: "success", // Recouvrement
  };
  return variants[type.toUpperCase()] || "neutral";
}

// ============================================
// Récupération des données
// ============================================

// 1. Détail du dossier
const {
  data: dossier,
  pending: dossierPending,
  error: dossierError,
} = await useFetch<DossierContentieux>(
  `/api/dossiers/${siren}/${numeroProcedure}`,
);

// 2. Liste des échéanciers
const { data: echeanciers, pending: echeanciersPending } = await useFetch<
  ApiPaginatedResponse<Echeancier>
>(`/api/dossiers/${siren}/${numeroProcedure}/echeanciers`);

// 3. Historique des échéances (chargé quand un échéancier est sélectionné)
const echeancesUrl = computed(() => {
  if (!selectedEcheancier.value) return "";
  return `/api/echeanciers/${siren}/${numeroProcedure}/${selectedEcheancier.value.NO_ECHR_PCTX}/echeances`;
});

const {
  data: echeances,
  pending: echeancesPending,
  execute: fetchEcheances,
} = await useFetch<ApiPaginatedResponse<HistoriqueEcheance>>(
  () => echeancesUrl.value || "/api/placeholder",
  {
    watch: [echeancesUrl],
    immediate: false,
    // Ne pas exécuter si l'URL est vide
    default: () => ({ data: [], total: 0, page: 1, limit: 100 }),
  },
);

// ============================================
// Gestionnaires d'événements
// ============================================

/**
 * Gère le clic sur un échéancier → charge les échéances
 */
function handleEcheancierClick(echeancier: Echeancier): void {
  selectedEcheancier.value = echeancier;
  selectedEcheance.value = null;

  // Mettre à jour l'URL avec le query param
  navigateTo(
    {
      path: route.path,
      query: { echeancier: echeancier.NO_ECHR_PCTX },
    },
    { replace: true },
  );
}

/**
 * Gère le clic sur une échéance → ouvre la modal
 */
function handleEcheanceClick(echeance: HistoriqueEcheance): void {
  echeanceForModal.value = echeance;
  showEcheanceModal.value = true;
}

// ============================================
// Métadonnées de la page
// ============================================

useHead({
  title: computed(() => `Dossier ${siren} - Contentieux SIDO – CXS`),
});
</script>

<style scoped>
/* Styles spécifiques à cette page si nécessaire */
</style>
