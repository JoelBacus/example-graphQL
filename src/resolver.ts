import type {
  AddBuildingArgs,
  BuildingArgs,
  UpdateBuildingArgs,
} from "./types/building.js";
import {
    getAllBuildings, 
    getBuilding, 
    addNewBuilding, 
    updateBuildingById,
    deleteBuildingById
} from "./models/building.model.js";
export const resolvers = {
  Query: {
    buildings: async () => await getAllBuildings(),

    building: async (_parent: unknown, args: BuildingArgs) => {
      return await getBuilding(args)
    },
  },

  Mutation: {
    addBuilding: async (_parent: unknown, args: AddBuildingArgs) => {
        try {
            const affected_rows = await addNewBuilding(args);

            return {
                affectedRows: affected_rows,
                ...args,
            };
        } catch (error) {
            console.error(error);
            throw error;
        }
    },

    updateBuilding: async (_parent: unknown, args: UpdateBuildingArgs) => {
        try {
            const affected_rows = await updateBuildingById(args)

            return {
                affectedRows: affected_rows,
                ...args
            };
        } catch (error) {
            console.error(error);
            throw error;
        }
      
    },

    deleteBuilding: async (_parent: unknown, args: BuildingArgs) => {
        try {
            await deleteBuildingById(args)

            return "Building deleted successfully";
        } catch (error) {
            console.error(error);
            throw error;
        }
    },
  },
};
