import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true },
  nombre: { type: String, required: true },
  foto: { type: String },
  descripcion: { type: String },
  cantidad: { type: Number, required: true, min: 0, default: 0 },
  precio: { type: Number, required: true, min: 0 }
}, { timestamps: true });

const Item = mongoose.model("Item", itemSchema);
export default Item;
