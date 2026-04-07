import db from "../db.js";
import type { ResultSetHeader } from "mysql2";
import type {
  AddBuildingArgs,
  BuildingArgs,
  BuildingRow,
  UpdateBuildingArgs,
} from "../types/building.js";

export const getAllBuildings = async (): Promise<BuildingRow[]> => {
    const [rows] = await db.query<BuildingRow[]>(
    "SELECT * FROM m_building LIMIT 10"
    );
    return rows;
}

export const getBuilding = async ({ id }: BuildingArgs): Promise<BuildingRow | null> => {
    const [rows] = await db.query<BuildingRow[]>(
        "SELECT * FROM m_building WHERE building_id = ?",
        [id]
    );
    return rows[0] ?? null;
}

export const addNewBuilding = async ({ building_name_text, complex_name_text, access_key }: AddBuildingArgs): Promise<number> => {
    const [result] = await db.query<ResultSetHeader>(
        `INSERT INTO m_building (building_name_text, complex_name_text, access_key, delete_flg, c_datetime)
         VALUES (?, ?, ?, 0, NOW())`,
        [building_name_text, complex_name_text ?? null, access_key ?? null]
    );
    return result.affectedRows;
}

export const updateBuildingById = async ({ building_id, building_name_text, complex_name_text, access_key }: UpdateBuildingArgs): Promise<number> => {
    const [result] = await db.query<ResultSetHeader>(
        `UPDATE m_building
            SET building_name_text = ?, complex_name_text = ?, access_key = ?
            WHERE building_id = ?`,
        [
            building_name_text,
            complex_name_text ?? null,
            access_key ?? null,
            building_id,
        ]
    );
    return result.affectedRows;
}

export const deleteBuildingById = async ({ id }: BuildingArgs): Promise<void> => {
    await db.query<ResultSetHeader>(
        "DELETE FROM m_building WHERE building_id = ?",
        [id]
    );
}