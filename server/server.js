import express from "express";
import cors from "cors";
import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// ✅ Use cors middleware for all routes and allow credentials
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));

app.use(express.json());

// PostgreSQL setup...
const pool = new Pool({
  host: process.env.PGHOST,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  port: Number(process.env.PGPORT),
});

// Your routes...
app.post("/api/unlock", async (req, res) => {
  const { code, testId } = req.body;
  if (!code || !testId) return res.status(400).json({ message: "Missing code or testId" });

  try {
    const result = await pool.query(
      "SELECT 1 FROM unlock_codes WHERE code = $1 AND test_id = $2 LIMIT 1",
      [code.trim(), testId]
    );

    if (result.rows.length > 0) return res.json({ success: true });
    return res.status(401).json({ success: false });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// app.get("/api/unlock", async (req, res) => {
//   try {
//     const result = await pool.query( "SELECT test_id, code FROM unlock_codes ORDER BY test_id" )
//     res.json(result.rows);
//   } catch(err) {
//     console.error("FETCH CODE ERROR:", err);
//     res.status(500).json({message: "server error"});
//   }
// })
// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
