/**
 * Fonctions utilitaires pour le formatage des données
 *
 * Ces helpers sont utilisés dans toute l'application pour formater
 * de manière cohérente les dates, montants et autres valeurs.
 */

/**
 * Formate une date au format français (DD/MM/YYYY)
 *
 * @param date - Date à formater (Date, string ou null)
 * @returns Chaîne formatée ou null si la date est invalide
 *
 * @example
 * formatDate('2024-01-15') // '15/01/2024'
 * formatDate(null) // null
 */
export function formatDate(
  date: Date | string | null | undefined,
): string | null {
  if (!date) return null;

  try {
    const d = new Date(date);

    // Vérifier si la date est valide
    if (isNaN(d.getTime())) return null;

    return d.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return null;
  }
}

/**
 * Formate une date avec l'heure au format français
 *
 * @param date - Date à formater
 * @returns Chaîne formatée avec heure ou null
 *
 * @example
 * formatDateTime('2024-01-15T14:30:00') // '15/01/2024 14:30'
 */
export function formatDateTime(
  date: Date | string | null | undefined,
): string | null {
  if (!date) return null;

  try {
    const d = new Date(date);

    if (isNaN(d.getTime())) return null;

    return d.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return null;
  }
}

/**
 * Formate un montant en euros
 *
 * @param amount - Montant à formater
 * @returns Chaîne formatée en euros ou '—' si null
 *
 * @example
 * formatCurrency(1234.56) // '1 234,56 €'
 * formatCurrency(null) // '—'
 */
export function formatCurrency(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return "—";

  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formate un nombre avec séparateurs de milliers
 *
 * @param value - Nombre à formater
 * @returns Chaîne formatée ou '—' si null
 *
 * @example
 * formatNumber(1234567) // '1 234 567'
 */
export function formatNumber(value: number | null | undefined): string {
  if (value === null || value === undefined) return "—";

  return new Intl.NumberFormat("fr-FR").format(value);
}

/**
 * Formate un SIREN (ajoute des espaces pour la lisibilité)
 *
 * @param siren - SIREN à formater (9 caractères)
 * @returns SIREN formaté (XXX XXX XXX)
 *
 * @example
 * formatSiren('123456789') // '123 456 789'
 */
export function formatSiren(siren: string | null | undefined): string {
  if (!siren) return "—";

  // Nettoyer le SIREN (enlever les espaces existants)
  const cleaned = siren.replace(/\s/g, "");

  // Formater avec des espaces tous les 3 caractères
  return cleaned.replace(/(\d{3})(?=\d)/g, "$1 ");
}

/**
 * Retourne un libellé lisible pour le type de procédure
 *
 * @param code - Code du type de procédure (1 caractère)
 * @returns Libellé correspondant ou le code si inconnu
 */
export function formatTypeProcedure(code: string | null | undefined): string {
  if (!code) return "—";

  const types: Record<string, string> = {
    A: "Amiable",
    C: "Contentieux",
    J: "Judiciaire",
    R: "Recouvrement",
    // Ajouter d'autres codes si nécessaire
  };

  return types[code.toUpperCase()] || code;
}

/**
 * Retourne un libellé lisible pour la périodicité
 *
 * @param code - Code de périodicité (1 caractère)
 * @returns Libellé correspondant
 */
export function formatPeriodicite(code: string | null | undefined): string {
  if (!code) return "—";

  const periodicites: Record<string, string> = {
    M: "Mensuel",
    T: "Trimestriel",
    S: "Semestriel",
    A: "Annuel",
    // Ajouter d'autres codes si nécessaire
  };

  return periodicites[code.toUpperCase()] || code;
}

/**
 * Formate un booléen O/N en Oui/Non
 *
 * @param value - Valeur O ou N
 * @returns 'Oui', 'Non' ou '—'
 */
export function formatOuiNon(value: string | null | undefined): string {
  if (!value) return "—";

  return value.toUpperCase() === "O" ? "Oui" : "Non";
}

/**
 * Tronque un texte à une longueur maximale
 *
 * @param text - Texte à tronquer
 * @param maxLength - Longueur maximale
 * @returns Texte tronqué avec '...' si nécessaire
 */
export function truncate(
  text: string | null | undefined,
  maxLength: number = 50,
): string {
  if (!text) return "—";

  if (text.length <= maxLength) return text;

  return text.substring(0, maxLength - 3) + "...";
}
