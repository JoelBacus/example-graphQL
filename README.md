# Example Practice Graph QL 

A simple GraphQL API built with Node.js, TypeScript, Express, Apollo Server, and MySQL.

## Tech Stack

- Node.js
- TypeScript
- Express
- Apollo Server
- MySQL
- Docker Compose

## Prerequisites

Make sure these are installed on your machine:

- Node.js
- npm
- Docker
- Docker Compose

## Project Setup

Install dependencies:

```bash
npm install
```

## Database Setup

Start MySQL with Docker Compose:

```bash
docker-compose up -d
```

This starts a MySQL container with:

- database: `simple_real_app`
- port: `3307`

Current database connection in [src/db.ts](/home/joel/personalprj/mymini-project/src/db.ts) uses:

- host: `127.0.0.1`
- port: `3307`
- user: `app_user`
- password: `password123`
- database: `simple_real_app`

Important:
The current [docker-compose.yml](/home/joel/personalprj/mymini-project/docker-compose.yml) only creates the `root` user by default. It does not create `app_user` automatically.

Before running the app, you should either:

1. Update [src/db.ts](/home/joel/personalprj/mymini-project/src/db.ts) to use the MySQL credentials from Docker Compose.
2. Or create the `app_user` user manually inside MySQL.

## Build the App

```bash
npm run build
```

This compiles TypeScript from `src/` into `dist/`.

## Run the App

For development:

```bash
npm run dev
```

This currently runs:

1. `npm run build`
2. `node dist/index.js`

To run the compiled app directly:

```bash
npm start
```

## GraphQL Endpoint

When the server starts successfully, it runs on:

```text
http://localhost:4000/graphql
```

## Suggested Run Order

Use this order when starting the project:

```bash
docker-compose up -d
npm install
npm run build
npm run dev
```

## Notes

- If MySQL connection fails, check the credentials in [src/db.ts](/home/joel/personalprj/mymini-project/src/db.ts).
- If the GraphQL server starts but queries fail, make sure the required tables already exist in the `simple_real_app` database.
- The app listens on `0.0.0.0:4000`, so it is reachable from your machine at `http://localhost:4000/graphql`.
