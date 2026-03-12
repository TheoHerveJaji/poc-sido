<!--
  Composant Modal pour afficher le détail d'une échéance
  
  Props :
  - modelValue (boolean) : État d'ouverture de la modal
  - echeance (HistoriqueEcheance | null) : Données de l'échéance à afficher
  
  Événements :
  - update:modelValue : Émis quand la modal est fermée
  
  Utilise les composants Lucie : LcModal, LcButton, LcIcon, LcPill
-->

<template>
  <LcModal
    id="echeance-detail-modal"
    :model-value="modelValue"
    :close-on-backdrop="true"
    width="650px"
    height="auto"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <div class="modal-content">
      <!-- Header de la modal avec icône -->
      <div
        class="modal-header flex flex--align-center gap--small mb--regularer"
      >
        <LcIcon
          id="modal-icon"
          name="file-text"
          color="primary-600"
          size="large"
        />
        <h2 class="modal-content__title">
          Détail de l'échéance N° {{ echeance?.NO_ECHC_PCTX }}
        </h2>
      </div>

      <!-- Grille des informations -->
      <div v-if="echeance" class="detail-grid">
        <!-- SIREN -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-siren"
              name="building"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            SIREN
          </span>
          <span class="detail-item__value font-mono">{{
            formatSiren(echeance.SIREN)
          }}</span>
        </div>

        <!-- Numéro de procédure -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-procedure"
              name="folder"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            N° Procédure
          </span>
          <span class="detail-item__value">{{
            echeance.NUMERO_PROCEDURE
          }}</span>
        </div>

        <!-- Numéro d'échéancier -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-echeancier"
              name="calendar"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            N° Échéancier
          </span>
          <span class="detail-item__value">{{ echeance.NO_ECHR_PCTX }}</span>
        </div>

        <!-- Numéro d'échéance -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-echeance"
              name="hash"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            N° Échéance
          </span>
          <span class="detail-item__value font-medium">{{
            echeance.NO_ECHC_PCTX
          }}</span>
        </div>

        <!-- Date de l'échéance -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-date-echc"
              name="calendar"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            Date échéance
          </span>
          <span v-if="echeance.DATE_ECHC" class="detail-item__value">
            {{ formatDate(echeance.DATE_ECHC) }}
          </span>
          <LcIcon
            v-else
            id="icon-no-date-echc"
            name="minus"
            color="neutral-400"
          />
        </div>

        <!-- Date de règlement -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-date-regt"
              name="check-circle"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            Date règlement
          </span>
          <span
            v-if="echeance.DATE_REGT"
            class="detail-item__value text--success flex flex--align-center"
          >
            <LcIcon
              id="icon-check-modal"
              name="check"
              size="small"
              color="success-500"
              class="mr--micro"
            />
            {{ formatDate(echeance.DATE_REGT) }}
          </span>
          <LcPill
            v-else
            id="pill-non-regle-modal"
            :variant="COLOR_ENUM.WARNING"
            size="small"
          >
            Non réglé
          </LcPill>
        </div>

        <!-- Montant -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-montant"
              name="euro"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            Montant
          </span>
          <span class="detail-item__value text--semibold">
            {{ formatCurrency(echeance.MONT_ECHC) }}
          </span>
        </div>

        <!-- Date de création -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-creation"
              name="plus-circle"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            Date création
          </span>
          <span v-if="echeance.DCRE_ECHC_PCTX" class="detail-item__value">
            {{ formatDate(echeance.DCRE_ECHC_PCTX) }}
          </span>
          <LcIcon
            v-else
            id="icon-no-dcre-modal"
            name="minus"
            color="neutral-400"
          />
        </div>

        <!-- Top comptabilité -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-compta"
              name="send"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            Transmis compta
          </span>
          <LcPill
            :id="`pill-compta-modal-${echeance.TOP_COMPTA}`"
            :variant="
              echeance.TOP_COMPTA === 'O'
                ? COLOR_ENUM.SUCCESS
                : COLOR_ENUM.NEUTRAL
            "
            size="small"
          >
            <LcIcon
              v-if="echeance.TOP_COMPTA === 'O'"
              id="icon-compta-check-modal"
              name="check"
              size="small"
              class="mr--micro"
            />
            {{ echeance.TOP_COMPTA === "O" ? "Oui" : "Non" }}
          </LcPill>
        </div>

        <!-- Date de mise à jour -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-maj"
              name="edit"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            Dernière MAJ
          </span>
          <span v-if="echeance.DMAJ_ECHC_PCTX" class="detail-item__value">
            {{ formatDate(echeance.DMAJ_ECHC_PCTX) }}
          </span>
          <LcIcon
            v-else
            id="icon-no-dmaj-modal"
            name="minus"
            color="neutral-400"
          />
        </div>

        <!-- Gestionnaire -->
        <div class="detail-item">
          <span class="detail-item__label flex flex--align-center">
            <LcIcon
              id="icon-gestionnaire"
              name="user"
              size="small"
              color="neutral-500"
              class="mr--micro"
            />
            Gestionnaire
          </span>
          <span v-if="echeance.UMAJ_ECHC_PCTX" class="detail-item__value">
            {{ echeance.UMAJ_ECHC_PCTX }}
          </span>
          <LcIcon
            v-else
            id="icon-no-gestionnaire"
            name="minus"
            color="neutral-400"
          />
        </div>
      </div>

      <!-- Bouton de fermeture -->
      <div class="modal-footer flex flex--justify-end mt--regularer">
        <LcButton
          id="btn-close-modal"
          variant="primary"
          icon-left="x"
          role="button"
          @click="$emit('update:modelValue', false)"
        >
          Fermer
        </LcButton>
      </div>
    </div>
  </LcModal>
</template>

<script setup lang="ts">
import {
  LcModal,
  LcButton,
  LcIcon,
  LcPill,
} from "@projetlucie/lc-front-components";
import { COLOR_ENUM } from "@projetlucie/lc-front-components/global";
import type { HistoriqueEcheance } from "~/types/database";
import { formatDate, formatCurrency, formatSiren } from "~/utils/formatters";

// Props du composant
defineProps<{
  modelValue: boolean;
  echeance: HistoriqueEcheance | null;
}>();

// Événements émis
defineEmits<{
  "update:modelValue": [value: boolean];
}>();
</script>

<style scoped>
.modal-header {
  padding-bottom: 16px;
  border-bottom: 1px solid var(--lc-color-neutral-200, #e9ecef);
}

.modal-footer {
  padding-top: 16px;
  border-top: 1px solid var(--lc-color-neutral-200, #e9ecef);
}
</style>
