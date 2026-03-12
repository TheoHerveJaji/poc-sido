/**
 * Types TypeScript pour les entités de la base de données
 * Ces interfaces correspondent aux tables MySQL de l'application CXSRE701
 *
 * Convention : Les noms de colonnes sont en MAJUSCULES pour correspondre
 * exactement aux noms de colonnes MySQL.
 */

import type { RowDataPacket } from "mysql2";

// ============================================
// Table CXS_DOSSIERS_CONTENTIEUX
// ============================================

/**
 * Représente un dossier en contentieux
 * Clé primaire composite : SIREN + NUMERO_PROCEDURE
 */
export interface DossierContentieux extends RowDataPacket {
  /** SIREN de l'entreprise (9 caractères) */
  SIREN: string;

  /** Numéro d'ordre de la procédure contentieux */
  NUMERO_PROCEDURE: number;

  /** Code département (2 caractères) */
  DEPARTEMENT: string | null;

  /** Type de procédure (1 caractère) */
  TYPE_PROCEDURE: string | null;

  /** Solde sigma migré */
  SOLDE_SIGMA_MIGRE: number | null;

  /** Solde actuel */
  SOLDE: number | null;

  /** Code Convention Collective Nationale (10 caractères) */
  CCN: string | null;

  /** Exercice minimum */
  EXERCICE_MINI: number | null;

  /** Trimestre minimum (1-4) */
  TRIMESTRE_MINI: number | null;

  /** Exercice maximum */
  EXERCICE_MAX: number | null;

  /** Trimestre maximum (1-4) */
  TRIMESTRE_MAX: number | null;

  /** Top passage en pertes (O/N) */
  TOP_PERTES: string | null;

  /** Date de dernière mise à jour */
  DMAJ_PCTX: Date | string | null;

  /** Matricule du gestionnaire ayant fait la mise à jour */
  UMAJ_PCTX: string | null;
}

// ============================================
// Table CXS_ECHEANCIER
// ============================================

/**
 * Représente un échéancier associé à un dossier contentieux
 * Clé primaire composite : SIREN + NUMERO_PROCEDURE + NO_ECHR_PCTX
 */
export interface Echeancier extends RowDataPacket {
  /** SIREN de l'entreprise (9 caractères) */
  SIREN: string;

  /** Numéro d'ordre de la procédure contentieux */
  NUMERO_PROCEDURE: number;

  /** Numéro d'ordre de l'échéancier */
  NO_ECHR_PCTX: number;

  /** Type de procédure (1 caractère) */
  TYPE_PROCEDURE: string | null;

  /** Date d'ouverture de la procédure contentieux */
  DDEB_PCTX: Date | string | null;

  /** Date d'effet du plan */
  DATE_PLAN: Date | string | null;

  /** Auxiliaire (50 caractères) */
  AUXILIAIRE: string | null;

  /** Type d'auxiliaire (25 caractères) */
  TYPE_AUXILIAIRE: string | null;

  /** Date de la première échéance */
  DATE_PREM_ECHC: Date | string | null;

  /** Date de la prochaine échéance */
  DATE_PRCH_ECHC: Date | string | null;

  /** Durée de l'échéancier (en mois) */
  DUREE_ECHR: number | null;

  /** Périodicité des échéances (M=Mensuel, T=Trimestriel, etc.) */
  CODE_PDCI_ECHR: string | null;

  /** Date de dernière mise à jour */
  DMAJ_PCTX: Date | string | null;

  /** Matricule du gestionnaire */
  UMAJ_PCTX: string | null;
}

// ============================================
// Table CXS_HISTORIQUE_ECHEANCES
// ============================================

/**
 * Représente une échéance dans l'historique
 * Clé primaire composite : SIREN + NUMERO_PROCEDURE + NO_ECHR_PCTX + NO_ECHC_PCTX
 */
export interface HistoriqueEcheance extends RowDataPacket {
  /** SIREN de l'entreprise (9 caractères) */
  SIREN: string;

  /** Numéro d'ordre de la procédure contentieux */
  NUMERO_PROCEDURE: number;

  /** Numéro d'ordre de l'échéancier */
  NO_ECHR_PCTX: number;

  /** Numéro d'ordre de l'échéance */
  NO_ECHC_PCTX: number;

  /** Date de l'échéance */
  DATE_ECHC: Date | string | null;

  /** Date de règlement */
  DATE_REGT: Date | string | null;

  /** Montant de l'échéance */
  MONT_ECHC: number | null;

  /** Date de création de l'échéance */
  DCRE_ECHC_PCTX: Date | string | null;

  /** Top règlements transmis à la compta (O/N) */
  TOP_COMPTA: string | null;

  /** Date de mise à jour */
  DMAJ_ECHC_PCTX: Date | string | null;

  /** Matricule du gestionnaire */
  UMAJ_ECHC_PCTX: string | null;
}

// ============================================
// Types pour les réponses API
// ============================================

/**
 * Format standard de réponse API paginée
 */
export interface ApiPaginatedResponse<T> {
  data: T[];
  total: number;
}

/**
 * Paramètres de requête pour la pagination
 */
export interface ApiPaginationQuery {
  page?: string;
  limit?: string;
  sortBy?: string;
  sortType?: "asc" | "desc";
  siren?: string;
}
