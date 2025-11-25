import mysql, { Pool, PoolOptions } from "mysql2/promise";

const useSsl =
  process.env.MYSQL_SSL?.toLowerCase() === "true" ||
  process.env.MYSQL_PORT === "25060";

const config: PoolOptions = {
  host: process.env.MYSQL_HOST,
  port: Number(process.env.MYSQL_PORT ?? 3306),
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: useSsl
    ? {
        rejectUnauthorized: false,
      }
    : undefined,
};

// Lazily create the pool so local dev without envs doesn't crash on import.
declare global {
  var mysqlPool: Pool | undefined;
}

const pool = global.mysqlPool ?? mysql.createPool(config);

if (process.env.NODE_ENV !== "production") {
  global.mysqlPool = pool;
}

export default pool;

