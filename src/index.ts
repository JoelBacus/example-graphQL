import express from "express";
import { ApolloServer } from "apollo-server-express";
import { typeDefs } from "./schema.js";
import { resolvers } from "./resolver.js";

async function startServer() {
  const app = express();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();
  server.applyMiddleware({
    app: app as Parameters<typeof server.applyMiddleware>[0]["app"],
  });

  app.listen(4000, "0.0.0.0", () => {
    console.log("Server ready at http://localhost:4000/graphql");
  });
}

startServer();
