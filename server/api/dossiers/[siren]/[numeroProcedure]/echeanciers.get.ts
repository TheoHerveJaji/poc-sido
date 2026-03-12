/**
 * API : Liste des échéanciers d'un dossier contentieux
 *
 * GET /api/dossiers/:siren/:numeroProcedure/echeanciers
 *
 * Paramètres de route :
 * - siren (string) : SIREN du dossier
 * - numeroProcedure (string) : Numéro de procédure
 *
 * Réponse : { data: Echeancier[], total: number }
 */

import { getPool } from "~/server/utils/db";
import type { Echeancier, ApiPaginatedResponse } from "~/types/database";
import type { RowDataPacket } from "mysql2";

export default defineEventHandler(
  async (event): Promise<ApiPaginatedResponse<Echeancier>> => {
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
      // Requête pour récupérer les échéanciers
      const query = `
      SELECT 
        SIREN,
        NUMERO_PROCEDURE,
        NO_ECHR_PCTX,
        TYPE_PROCEDURE,
        DDEB_PCTX,
        DATE_PLAN,
        AUXILIAIRE,
        TYPE_AUXILIAIRE,
        DATE_PREM_ECHC,
        DATE_PRCH_ECHC,
        DUREE_ECHR,
        CODE_PDCI_ECHR,
        DMAJ_PCTX,
        UMAJ_PCTX
      FROM CXS_ECHEANCIER
      WHERE SIREN = ? AND NUMERO_PROCEDURE = ?
      ORDER BY NO_ECHR_PCTX ASC
    `;

      const countQuery = `
      SELECT COUNT(*) as total 
      FROM CXS_ECHEANCIER 
      WHERE SIREN = ? AND NUMERO_PROCEDURE = ?
    `;

      // Exécution des requêtes en parallèle
      const [dataResult, countResult] = await Promise.all([
        db.query<Echeancier[]>(query, [siren, numeroProcedure]),
        db.query<RowDataPacket[]>(countQuery, [siren, numeroProcedure]),
      ]);

      const data = dataResult[0];
      const total = (countResult[0][0] as any)?.total || 0;

      return { data, total };
    } catch (error) {
      console.error(
        "[API] Erreur lors de la récupération des échéanciers:",
        error,
      );

      throw createError({
        statusCode: 500,
        message: "Erreur lors de la récupération des échéanciers",
      });
    }
  },
);
