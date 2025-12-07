import Item from "../models/Item.js";

export const index = async (req, res) => {
  const items = await Item.find().sort({ createdAt: -1 });
  res.render("index", { items });
};

export const newForm = (req, res) => {
  res.render("new");
};

export const create = async (req, res) => {
  try {
    const { codigo, nombre, descripcion, cantidad, precio } = req.body;
    const foto = req.file ? `/uploads/${req.file.filename}` : "";
    const item = new Item({
      codigo, nombre, descripcion,
      cantidad: Number(cantidad), precio: Number(precio),
      foto
    });
    await item.save();
    res.redirect("/items");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al crear el item: " + err.message);
  }
};

export const show = async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).send("No encontrado");
  res.render("show", { item });
};

export const editForm = async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).send("No encontrado");
  res.render("edit", { item });
};

export const update = async (req, res) => {
  try {
    const { codigo, nombre, descripcion, cantidad, precio } = req.body;
    const updateData = {
      codigo, nombre, descripcion,
      cantidad: Number(cantidad), precio: Number(precio)
    };
    if (req.file) updateData.foto = `/uploads/${req.file.filename}`;
    await Item.findByIdAndUpdate(req.params.id, updateData, { runValidators: true });
    res.redirect("/items");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al actualizar: " + err.message);
  }
};

export const remove = async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.redirect("/items");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al eliminar");
  }
};
