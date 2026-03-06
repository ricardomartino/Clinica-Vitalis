import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";

const db = new Database("clinic.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_name TEXT NOT NULL,
    doctor_type TEXT NOT NULL,
    appointment_date TEXT NOT NULL,
    appointment_time TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/appointments", (req, res) => {
    const appointments = db.prepare("SELECT * FROM appointments ORDER BY appointment_date DESC, appointment_time DESC").all();
    res.json(appointments);
  });

  app.post("/api/appointments", (req, res) => {
    const { patient_name, doctor_type, appointment_date, appointment_time } = req.body;
    
    if (!patient_name || !doctor_type || !appointment_date || !appointment_time) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios" });
    }

    try {
      const info = db.prepare(
        "INSERT INTO appointments (patient_name, doctor_type, appointment_date, appointment_time) VALUES (?, ?, ?, ?)"
      ).run(patient_name, doctor_type, appointment_date, appointment_time);
      
      res.status(201).json({ id: info.lastInsertRowid });
    } catch (err) {
      res.status(500).json({ error: "Erro ao salvar agendamento" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
