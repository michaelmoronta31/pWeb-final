import express from "express";
import methodOverride from "method-override";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import itemsRouter from "./routes/items.js"; // aún lo crearás más abajo

dotenv.config();
connectDB();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// Vistas
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Rutas
app.use("/items", itemsRouter);

app.get("/", (req, res) => res.redirect("/items"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
