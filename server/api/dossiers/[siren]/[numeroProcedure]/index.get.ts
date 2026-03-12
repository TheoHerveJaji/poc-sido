/**
 * API : Détail d'un dossier contentieux
 *
 * GET /api/dossiers/:siren/:numeroProcedure
 *
 * Paramètres de route :
 * - siren (string) : SIREN du dossier
 * - numeroProcedure (string) : Numéro de procédure
 *
 * Réponse : DossierContentieux | null
 */

import { getPool } from "~/server/utils/db";
import type { DossierContentieux } from "~/types/database";

export default defineEventHandler(
  async (event): Promise<DossierContentieux | null> => {
    // Récupération des paramètres de route
    const siren = getRouterParam(event, "siren");
    const numeroProcedure = getRouterParam(event, "numeroProcedure");

    // Validation des paramètres
    if (!siren || !numeroProcedure) {
      throw createError({
        statusCode: 400,
        message: "SIREN et numéro de procédure sont requis",
      });
    }

    const db = getPool();

    try {
      const query = `
      SELECT 
        SIREN,
        NUMERO_PROCEDURE,
        DEPARTEMENT,
        TYPE_PROCEDURE,
        SOLDE_SIGMA_MIGRE,
        SOLDE,
        CCN,
        EXERCICE_MINI,
        TRIMESTRE_MINI,
        EXERCICE_MAX,
        TRIMESTRE_MAX,
        TOP_PERTES,
        DMAJ_PCTX,
        UMAJ_PCTX
      FROM CXS_DOSSIERS_CONTENTIEUX
      WHERE SIREN = ? AND NUMERO_PROCEDURE = ?
    `;

      const [rows] = await db.query<DossierContentieux[]>(query, [
        siren,
        numeroProcedure,
      ]);

      if (rows.length === 0) {
        throw createError({
          statusCode: 404,
          message: `Dossier non trouvé : SIREN ${siren}, Procédure ${numeroProcedure}`,
        });
      }

      return rows[0];
    } catch (error: any) {
      // Si c'est déjà une erreur HTTP, la relancer
      if (error.statusCode) {
        throw error;
      }

      console.error("[API] Erreur lors de la récupération du dossier:", error);

      throw createError({
        statusCode: 500,
        message: "Erreur lors de la récupération du dossier contentieux",
      });
    }
  },
);
