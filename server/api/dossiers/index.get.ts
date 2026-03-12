/**
 * API : Liste des dossiers contentieux
 *
 * GET /api/dossiers
 *
 * Paramètres de requête :
 * - page (number) : Numéro de page (défaut: 1)
 * - limit (number) : Nombre d'éléments par page (défaut: 20)
 * - sortBy (string) : Colonne de tri (défaut: SIREN)
 * - sortType ('asc' | 'desc') : Direction du tri (défaut: asc)
 * - siren (string) : Filtrer par SIREN (recherche partielle)
 *
 * Réponse : { data: DossierContentieux[], total: number }
 */

import {
  getPool,
  calculateOffset,
  sanitizeColumnName,
} from "~/server/utils/db";
import type {
  DossierContentieux,
  ApiPaginatedResponse,
} from "~/types/database";
import type { RowDataPacket } from "mysql2";

export default defineEventHandler(
  async (event): Promise<ApiPaginatedResponse<DossierContentieux>> => {
    // Récupération des paramètres de requête
    const query = getQuery(event);

    const page = Math.max(1, parseInt(query.page as string) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(query.limit as string) || 20),
    );
    const sortBy = sanitizeColumnName((query.sortBy as string) || "SIREN");
    const sortType =
      (query.sortType as string)?.toLowerCase() === "desc" ? "DESC" : "ASC";
    const sirenFilter = (query.siren as string)?.trim() || "";

    const db = getPool();

    try {
      // Construction de la requête de base
      let baseQuery = `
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
    `;

      let countQuery = `SELECT COUNT(*) as total FROM CXS_DOSSIERS_CONTENTIEUX`;
      const params: any[] = [];

      // Ajout du filtre SIREN si présent
      if (sirenFilter) {
        const whereClause = ` WHERE SIREN LIKE ?`;
        baseQuery += whereClause;
        countQuery += whereClause;
        params.push(`${sirenFilter}%`);
      }

      // Ajout du tri
      baseQuery += ` ORDER BY ${sortBy} ${sortType}`;

      // Ajout de la pagination
      const offset = calculateOffset(page, limit);
      baseQuery += ` LIMIT ? OFFSET ?`;

      // Exécution des requêtes en parallèle
      const [dataResult, countResult] = await Promise.all([
        db.query<DossierContentieux[]>(baseQuery, [...params, limit, offset]),
        db.query<RowDataPacket[]>(countQuery, params),
      ]);

      const data = dataResult[0];
      const total = (countResult[0][0] as any)?.total || 0;

      return { data, total };
    } catch (error: any) {
      throw createError({
        statusCode: 500,
        message: `Erreur lors de la récupération des dossiers contentieux: ${error?.message || "Erreur inconnue"}`,
      });
    }
  },
);
