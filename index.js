import jsonServer from "json-server";
import cors from "cors";
import fs from "fs";

const PORT = process.env.PORT || 3001;
const DB_FILE = "db.json";

// ================================
// CONFIGURACIÓN DEL SERVIDOR
// ================================
const server = jsonServer.create();
const router = jsonServer.router(DB_FILE);
const middlewares = jsonServer.defaults();

// ================================
// MIDDLEWARES
// ================================
server.use(cors());
server.use(jsonServer.bodyParser);
server.use(middlewares);

// ================================
// VERIFICAR BASE DE DATOS
// ================================
if (!fs.existsSync(DB_FILE)) {
  console.error("❌ ERROR: No se encontró el archivo db.json");
  process.exit(1);
} else {
  console.log(`📁 Base de datos encontrada: ${DB_FILE}`);
}

// ================================
// LOG DE PETICIONES
// ================================
server.use((req, res, next) => {
  console.log(`➡️ [${req.method}] ${req.url}`);
  next();
});

// ================================
// MANEJO DE ERRORES GENERALES
// ================================
server.use((err, req, res, next) => {
  console.error("💥 Error en el servidor:", err.message);
  res.status(500).json({ error: "Error interno del servidor" });
});

// ================================
// INICIAR SERVIDOR
// ================================
server.use(router);
server.listen(PORT, (err) => {
  if (err) {
    console.error("🚫 No se pudo iniciar el servidor:", err.message);
    process.exit(1);
  } else {
    console.log(`✅ Servidor corriendo correctamente en http://localhost:${PORT}`);
    console.log("📡 Esperando solicitudes del frontend...");
  }
});
