/**
 * Définition des headers pour les composants LcTable
 * Ces configurations définissent l'affichage des colonnes dans les tableaux
 *
 * IMPORTANT: LcTable utilise `value` (pas `key`) pour identifier les colonnes
 * et `hasSlot: true` pour activer les templates personnalisés
 */

/**
 * Interface pour la définition d'un header de tableau Lucie
 * Conforme à l'interface TableHeader de @projetlucie/lc-front-components
 */
export interface LcTableHeader {
  /** Clé correspondant à la propriété de l'objet (OBLIGATOIRE) */
  value: string;

  /** Libellé affiché dans l'en-tête */
  text: string;

  /** La colonne est-elle triable ? */
  sortable?: boolean;

  /** Alignement du contenu : 'left' | 'center' | 'right' */
  align?: "left" | "center" | "right";

  /** Largeur de la colonne (ex: 150) */
  width?: number;

  /** Activer le slot personnalisé pour cette colonne */
  hasSlot?: boolean;

  /** Alignement du contenu dans la cellule : 'left' | 'center' | 'right' */
  itemAlign?: "left" | "center" | "right";
}

/**
 * Headers pour la table des dossiers contentieux
 */
export const DOSSIERS_HEADERS: LcTableHeader[] = [
  { value: "SIREN", text: "SIREN", sortable: true, width: 120, hasSlot: true },
  {
    value: "NUMERO_PROCEDURE",
    text: "N° Procédure",
    sortable: true,
    width: 120,
  },
  { value: "DEPARTEMENT", text: "Dépt", sortable: true, width: 80 },
  {
    value: "TYPE_PROCEDURE",
    text: "Type",
    sortable: true,
    width: 100,
    hasSlot: true,
  },
  {
    value: "SOLDE",
    text: "Solde",
    sortable: true,
    align: "right",
    width: 100,
    hasSlot: true,
    itemAlign: "right",
  },
  { value: "CCN", text: "CCN", sortable: true, width: 120 },
  { value: "EXERCICE_MINI", text: "Ex. Min", sortable: true, width: 100 },
  { value: "EXERCICE_MAX", text: "Ex. Max", sortable: true, width: 100 },
  {
    value: "DMAJ_PCTX",
    text: "Dernière MAJ",
    sortable: true,
    width: 130,
    hasSlot: true,
  },
];

/**
 * Headers pour la table des échéanciers
 */
export const ECHEANCIERS_HEADERS: LcTableHeader[] = [
  {
    value: "NO_ECHR_PCTX",
    text: "N° Échéancier",
    sortable: true,
    width: 60,
  },
  {
    value: "TYPE_PROCEDURE",
    text: "Type",
    sortable: true,
    width: 80,
    hasSlot: true,
  },
  {
    value: "DDEB_PCTX",
    text: "Date ouverture",
    sortable: true,
    width: 130,
    hasSlot: true,
  },
  {
    value: "DATE_PLAN",
    text: "Date plan",
    sortable: true,
    width: 130,
    hasSlot: true,
  },
  { value: "AUXILIAIRE", text: "Auxiliaire", sortable: true, width: 200 },
  {
    value: "TYPE_AUXILIAIRE",
    text: "Type auxiliaire",
    sortable: true,
    width: 180,
  },
  {
    value: "DATE_PREM_ECHC",
    text: "1ère échéance",
    sortable: true,
    width: 130,
    hasSlot: true,
  },
  {
    value: "DATE_PRCH_ECHC",
    text: "Prochaine éch.",
    sortable: true,
    width: 130,
    hasSlot: true,
  },
  {
    value: "DUREE_ECHR",
    text: "Durée",
    sortable: true,
    width: 100,
    hasSlot: true,
  },
  {
    value: "CODE_PDCI_ECHR",
    text: "Périodicité",
    sortable: true,
    width: 110,
    hasSlot: true,
  },
];

/**
 * Headers pour la table de l'historique des échéances
 */
export const ECHEANCES_HEADERS: LcTableHeader[] = [
  {
    value: "NO_ECHC_PCTX",
    text: "N° Échéance",
    sortable: true,
    width: 60,
  },
  {
    value: "DATE_ECHC",
    text: "Date échéance",
    sortable: true,
    width: 130,
    hasSlot: true,
  },
  {
    value: "DATE_REGT",
    text: "Date règlement",
    sortable: true,
    width: 130,
    hasSlot: true,
  },
  {
    value: "MONT_ECHC",
    text: "Montant",
    sortable: true,
    align: "right",
    width: 130,
    hasSlot: true,
    itemAlign: "right",
  },
  {
    value: "TOP_COMPTA",
    text: "Transmis compta",
    sortable: true,
    width: 140,
    hasSlot: true,
  },
  {
    value: "DCRE_ECHC_PCTX",
    text: "Date création",
    sortable: true,
    width: 130,
    hasSlot: true,
  },
  {
    value: "DMAJ_ECHC_PCTX",
    text: "Dernière MAJ",
    sortable: true,
    width: 130,
    hasSlot: true,
  },
];
