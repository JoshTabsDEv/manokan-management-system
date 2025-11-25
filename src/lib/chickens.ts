import { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import pool from "./db";

export type ChickenRecord = {
  id: number;
  batchName: string;
  quantity: number;
  status: string;
  notes: string | null;
  updatedAt: string;
};

export type ChickenInput = Omit<ChickenRecord, "id" | "updatedAt">;

const mapRow = (row: RowDataPacket): ChickenRecord => ({
  id: row.id,
  batchName: row.batch_name,
  quantity: row.quantity,
  status: row.status,
  notes: row.notes,
  updatedAt: row.updated_at?.toISOString?.() ?? row.updated_at,
});

const handleDbError = (error: unknown): never => {
  console.error("[DB] Chicken query failed", error);
  throw new Error(
    "Database connection failed. Check your MySQL host, credentials, and SSL settings.",
  );
};

export async function getChickens(): Promise<ChickenRecord[]> {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, batch_name, quantity, status, notes, updated_at FROM chickens ORDER BY updated_at DESC",
    );
    return rows.map(mapRow);
  } catch (error) {
    return handleDbError(error);
  }
}

export async function createChicken(input: ChickenInput): Promise<ChickenRecord> {
  try {
    const [result] = await pool.execute<ResultSetHeader>(
      "INSERT INTO chickens (batch_name, quantity, status, notes) VALUES (?, ?, ?, ?)",
      [input.batchName, input.quantity, input.status, input.notes],
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, batch_name, quantity, status, notes, updated_at FROM chickens WHERE id = ?",
      [result.insertId],
    );

    return mapRow(rows[0]);
  } catch (error) {
    return handleDbError(error);
  }
}

export async function updateChicken(id: number, input: ChickenInput): Promise<ChickenRecord> {
  try {
    await pool.execute<ResultSetHeader>(
      "UPDATE chickens SET batch_name = ?, quantity = ?, status = ?, notes = ? WHERE id = ?",
      [input.batchName, input.quantity, input.status, input.notes, id],
    );

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT id, batch_name, quantity, status, notes, updated_at FROM chickens WHERE id = ?",
      [id],
    );

    return mapRow(rows[0]);
  } catch (error) {
    return handleDbError(error);
  }
}

export async function deleteChicken(id: number): Promise<void> {
  try {
    await pool.execute<ResultSetHeader>("DELETE FROM chickens WHERE id = ?", [id]);
  } catch (error) {
    handleDbError(error);
  }
}

