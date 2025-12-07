import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import * as controller from "../controllers/itemsController.js";

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// multer - guarda en public/uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "..", "public", "uploads")),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Rutas CRUD
router.get("/", controller.index);            // listar
router.get("/new", controller.newForm);       // formulario nuevo
router.post("/", upload.single("foto"), controller.create); // crear
router.get("/:id", controller.show);          // ver detalle
router.get("/:id/edit", controller.editForm); // formulario editar
router.put("/:id", upload.single("foto"), controller.update); // actualizar
router.delete("/:id", controller.remove);     // eliminar

export default router;
