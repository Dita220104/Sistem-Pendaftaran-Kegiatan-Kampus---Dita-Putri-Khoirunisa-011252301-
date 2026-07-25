import pool from "../config/database";

export interface ActivityType {
  id?: number;
  name: string;
  description?: string;
}

// Ambil semua data
export async function getAllActivityTypes() {
  const [rows] = await pool.query(
    "SELECT * FROM activity_types ORDER BY id ASC"
  );

  return rows;
}

// Tambah data
export async function createActivityType(data: ActivityType) {
  const { name, description } = data;

  const [result] = await pool.query(
    "INSERT INTO activity_types(name, description) VALUES (?, ?)",
    [name, description]
  );

  return result;
}

// Update data
export async function updateActivityType(
  id: number,
  data: ActivityType
) {
  const { name, description } = data;

  const [result] = await pool.query(
    "UPDATE activity_types SET name=?, description=? WHERE id=?",
    [name, description, id]
  );

  return result;
}

// Hapus data
export async function deleteActivityType(id: number) {
  const [result] = await pool.query(
    "DELETE FROM activity_types WHERE id=?",
    [id]
  );

  return result;
}