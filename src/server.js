// ALERTA VIVO - servidor principal

const express = require("express");
const dotenv = require("dotenv");
const rateLimit = require("express-rate-limit");

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Segurança básica
app.set("trust proxy", true);

// Permitir JSON
app.use(express.json({ limit: "1mb" }));

// Anti spam / proteção
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 60,
});

app.use(limiter);

// Rota de teste
app.get("/", (req, res) => {
  res.status(200).json({
    status: "ok",
    project: "ALERTA VIVO",
  });
});

// SUBIR SERVIDOR
app.listen(port, () => {
  console.log("🚀 ALERTA VIVO rodando na porta " + port);
});
