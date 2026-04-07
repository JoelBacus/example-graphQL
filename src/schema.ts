import { gql } from "apollo-server-express";

export const typeDefs = gql`
  type Building {
    building_id: ID!
    building_name_text: String!
    complex_name_text: String
    access_key: String
  }

  type Query {
    buildings: [Building]
    building(id: ID!): Building
  }

  type Mutation {
    addBuilding(
      building_name_text: String!
      complex_name_text: String
      access_key: String
    ): Building

    updateBuilding(
      building_name_text: String!
      complex_name_text: String
      access_key: String
    ): Building

    deleteBuilding(id: ID!): String
  }
`;
