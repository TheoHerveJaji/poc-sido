/**
 * API : Historique des échéances d'un échéancier
 *
 * GET /api/echeanciers/:siren/:numeroProcedure/:noEchr/echeances
 *
 * Paramètres de route :
 * - siren (string) : SIREN du dossier
 * - numeroProcedure (string) : Numéro de procédure
 * - noEchr (string) : Numéro de l'échéancier
 *
 * Réponse : { data: HistoriqueEcheance[], total: number }
 */

import { getPool } from "~/server/utils/db";
import type {
  HistoriqueEcheance,
  ApiPaginatedResponse,
} from "~/types/database";
import type { RowDataPacket } from "mysql2";

export default defineEventHandler(
  async (event): Promise<ApiPaginatedResponse<HistoriqueEcheance>> => {
    // Récupération des paramètres de route
    const siren = getRouterParam(event, "siren");
    const numeroProcedure = getRouterParam(event, "numeroProcedure");
    const noEchr = getRouterParam(event, "noEchr");

    // Validation des paramètres
    if (!siren || !numeroProcedure || !noEchr) {
      throw createError({
        statusCode: 400,
        message:
          "SIREN, numéro de procédure et numéro d'échéancier sont requis",
      });
    }

    const db = getPool();

    try {
      // Requête pour récupérer l'historique des échéances
      const query = `
      SELECT 
        SIREN,
        NUMERO_PROCEDURE,
        NO_ECHR_PCTX,
        NO_ECHC_PCTX,
        DATE_ECHC,
        DATE_REGT,
        MONT_ECHC,
        DCRE_ECHC_PCTX,
        TOP_COMPTA,
        DMAJ_ECHC_PCTX,
        UMAJ_ECHC_PCTX
      FROM CXS_HISTORIQUE_ECHEANCES
      WHERE SIREN = ? AND NUMERO_PROCEDURE = ? AND NO_ECHR_PCTX = ?
      ORDER BY NO_ECHC_PCTX ASC
    `;

      const countQuery = `
      SELECT COUNT(*) as total 
      FROM CXS_HISTORIQUE_ECHEANCES 
      WHERE SIREN = ? AND NUMERO_PROCEDURE = ? AND NO_ECHR_PCTX = ?
    `;

      // Exécution des requêtes en parallèle
      const [dataResult, countResult] = await Promise.all([
        db.query<HistoriqueEcheance[]>(query, [siren, numeroProcedure, noEchr]),
        db.query<RowDataPacket[]>(countQuery, [siren, numeroProcedure, noEchr]),
      ]);

      const data = dataResult[0];
      const total = (countResult[0][0] as any)?.total || 0;

      return { data, total };
    } catch (error) {
      console.error(
        "[API] Erreur lors de la récupération des échéances:",
        error,
      );

      throw createError({
        statusCode: 500,
        message: "Erreur lors de la récupération de l'historique des échéances",
      });
    }
  },
);
