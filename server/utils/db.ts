/**
 * Configuration et pool de connexion MySQL
 * Utilise mysql2/promise pour les requêtes asynchrones
 *
 * Ce module crée un pool de connexions réutilisables pour optimiser
 * les performances et éviter de créer une nouvelle connexion à chaque requête.
 */

import mysql, {
  type Pool,
  type PoolOptions,
  type RowDataPacket,
} from "mysql2/promise";

// Variable pour stocker le pool de connexions (singleton)
let pool: Pool | null = null;

/**
 * Obtient le pool de connexions MySQL
 * Crée le pool lors du premier appel (pattern singleton)
 */
export function getPool(): Pool {
  if (!pool) {
    // Récupération de la configuration depuis runtimeConfig
    const config = useRuntimeConfig();

    const poolOptions: PoolOptions = {
      host: config.dbHost,
      port: parseInt(config.dbPort as string, 10),
      user: config.dbUser,
      password: config.dbPassword,
      database: config.dbName,

      // Configuration du pool
      waitForConnections: true, // Attendre si toutes les connexions sont utilisées
      connectionLimit: 10, // Nombre max de connexions simultanées
      maxIdle: 10, // Nombre max de connexions inactives
      idleTimeout: 60000, // Timeout des connexions inactives (60s)
      queueLimit: 0, // Pas de limite sur la file d'attente
      enableKeepAlive: true, // Maintenir les connexions actives
      keepAliveInitialDelay: 0, // Délai avant le premier keep-alive
    };

    pool = mysql.createPool(poolOptions);
  }

  return pool;
}

/**
 * Interface générique pour les résultats paginés
 */
export interface PaginatedResult<T> {
  data: T[];
  total: number;
}

/**
 * Paramètres de pagination pour les requêtes
 */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortType?: "asc" | "desc";
  search?: string;
}

/**
 * Calcule l'offset pour la pagination SQL
 */
export function calculateOffset(page: number, limit: number): number {
  return (page - 1) * limit;
}

/**
 * Valide et nettoie le nom de colonne pour éviter les injections SQL
 * Ne permet que les caractères alphanumériques et underscores
 */
export function sanitizeColumnName(column: string): string {
  return column.replace(/[^a-zA-Z0-9_]/g, "");
}

/**
 * Exécute une requête SELECT avec pagination
 * Retourne les données et le total pour la pagination
 */
export async function executePagedQuery<T extends RowDataPacket>(
  baseQuery: string,
  countQuery: string,
  params: any[],
  pagination: PaginationParams,
): Promise<PaginatedResult<T>> {
  const db = getPool();

  // Construction de la requête avec ORDER BY et LIMIT
  let query = baseQuery;

  if (pagination.sortBy) {
    const column = sanitizeColumnName(pagination.sortBy);
    const direction = pagination.sortType === "desc" ? "DESC" : "ASC";
    query += ` ORDER BY ${column} ${direction}`;
  }

  const offset = calculateOffset(pagination.page, pagination.limit);
  query += ` LIMIT ? OFFSET ?`;

  // Exécution des deux requêtes en parallèle
  const [dataResult, countResult] = await Promise.all([
    db.query<T[]>(query, [...params, pagination.limit, offset]),
    db.query<RowDataPacket[]>(countQuery, params),
  ]);

  const data = dataResult[0];
  const total = (countResult[0][0] as any)?.total || 0;

  return { data, total };
}
