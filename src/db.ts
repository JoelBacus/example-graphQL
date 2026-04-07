import { createPool } from "mysql2/promise";

const db = createPool({
  host: "127.0.0.1",
  user: "app_user",
  password: "password123",
  database: "simple_real_app",
  port: 3307,
});

export default db;
