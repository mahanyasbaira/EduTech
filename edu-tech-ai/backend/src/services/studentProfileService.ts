import { getPostgresPool } from "./../config/postgres";
import { UserRole } from "../models/roles";

export interface StudentProfile {
  userId: string;
  name: string;
  grade: number;
  interests: string[];
  role: UserRole;
  updatedAt: Date;
}

export const createStudentProfile = async (profile: Omit<StudentProfile, "updatedAt">) => {
  const pool = getPostgresPool();
  const query = `
    INSERT INTO students (user_id, name, grade, interests, role)
    VALUES ($1, $2, $3, $4, $5)
    ON CONFLICT (user_id) DO UPDATE
    SET name = EXCLUDED.name,
        grade = EXCLUDED.grade,
        interests = EXCLUDED.interests,
        role = EXCLUDED.role
    RETURNING user_id, name, grade, interests, role, updated_at;
  `;
  const result = await pool.query(query, [
    profile.userId,
    profile.name,
    profile.grade,
    profile.interests,
    profile.role
  ]);
  return result.rows[0];
};

export const fetchStudentProfile = async (userId: string): Promise<StudentProfile | null> => {
  const pool = getPostgresPool();
  const result = await pool.query("SELECT * FROM students WHERE user_id = $1", [userId]);
  if (!result.rowCount) {
    return null;
  }
  const row = result.rows[0];
  return {
    userId: row.user_id,
    name: row.name,
    grade: row.grade,
    interests: row.interests,
    role: row.role,
    updatedAt: row.updated_at
  };
};
