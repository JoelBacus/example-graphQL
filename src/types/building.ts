import type { RowDataPacket } from "mysql2";


export interface BuildingRow extends RowDataPacket {
  building_id: number;
  building_name_text: string;
  complex_name_text: string | null;
  access_key: string | null;
}

export type BuildingArgs = {
  id: string;
};

export type AddBuildingArgs = {
  building_name_text: string;
  complex_name_text?: string | null;
  access_key?: string | null;
};

export type UpdateBuildingArgs = {
  building_id: string;
  building_name_text: string;
  complex_name_text?: string | null;
  access_key?: string | null;
};