import { Category, Product } from '../models/index.js';
import { ForeignKeyConstraintError, ValidationError } from 'sequelize';
const includeCategory = [{ model: Category, as: 'category', attributes: ['id', 'name', 'description'] }];
const idOf = (value) => /^\d+$/.test(String(value)) && Number(value) > 0;
const invalid = (res, error) => {
  if (error instanceof ValidationError) return res.status(400).json({ error: 'Datos de producto inválidos', details: error.errors.map((item) => item.message) });
  if (error instanceof ForeignKeyConstraintError) return res.status(400).json({ error: 'categoryId no corresponde a una categoría existente' });
  console.error(error); return res.status(500).json({ error: 'Error interno del servidor' });
};
const validate = (data, partial = false) => {
  const errors = [];
  if (!partial || data.name !== undefined) if (typeof data.name !== 'string' || data.name.trim().length < 2 || data.name.trim().length > 120) errors.push('name debe tener entre 2 y 120 caracteres');
  if (!partial || data.price !== undefined) if (data.price === '' || !Number.isFinite(Number(data.price)) || Number(data.price) < 0) errors.push('price debe ser un número mayor o igual a 0');
  if (data.description !== undefined && data.description !== null && (typeof data.description !== 'string' || data.description.length > 500)) errors.push('description debe tener máximo 500 caracteres');
  if (data.stock !== undefined && (!Number.isInteger(Number(data.stock)) || Number(data.stock) < 0)) errors.push('stock debe ser un entero mayor o igual a 0');
  if (!partial || data.categoryId !== undefined) if (!idOf(data.categoryId)) errors.push('categoryId debe ser un entero positivo');
  return errors;
};
export const listProducts = async (_req, res) => {
  try { res.json(await Product.findAll({ include: includeCategory, order: [['id', 'ASC']] })); }
  catch (error) { invalid(res, error); }
};
export const getProduct = async (req, res) => {
  if (!idOf(req.params.id)) return res.status(400).json({ error: 'ID inválido' });
  try { const item = await Product.findByPk(req.params.id, { include: includeCategory }); return item ? res.json(item) : res.status(404).json({ error: 'Producto no encontrado' }); }
  catch (error) { return invalid(res, error); }
};
export const createProduct = async (req, res) => {
  const body = req.body ?? {}; const errors = validate(body);
  if (errors.length) return res.status(400).json({ error: 'Datos inválidos', details: errors });
  try {
    const category = await Category.findByPk(body.categoryId);
    if (!category) return res.status(400).json({ error: 'categoryId no corresponde a una categoría existente' });
    const item = await Product.create({ name: body.name.trim(), description: body.description ?? null, price: Number(body.price), stock: body.stock === undefined ? 0 : Number(body.stock), categoryId: Number(body.categoryId) });
    return res.status(201).json(await Product.findByPk(item.id, { include: includeCategory }));
  } catch (error) { return invalid(res, error); }
};
export const updateProduct = async (req, res) => {
  if (!idOf(req.params.id)) return res.status(400).json({ error: 'ID inválido' });
  const body = req.body ?? {}; const errors = validate(body, true);
  if (!Object.keys(body).some((key) => ['name', 'description', 'price', 'stock', 'categoryId'].includes(key))) errors.push('Envía al menos un campo para actualizar');
  if (errors.length) return res.status(400).json({ error: 'Datos inválidos', details: errors });
  try {
    const item = await Product.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Producto no encontrado' });
    if (body.categoryId !== undefined && !(await Category.findByPk(body.categoryId))) return res.status(400).json({ error: 'categoryId no corresponde a una categoría existente' });
    await item.update({ ...(body.name !== undefined && { name: body.name.trim() }), ...(body.description !== undefined && { description: body.description }), ...(body.price !== undefined && { price: Number(body.price) }), ...(body.stock !== undefined && { stock: Number(body.stock) }), ...(body.categoryId !== undefined && { categoryId: Number(body.categoryId) }) });
    return res.json(await Product.findByPk(item.id, { include: includeCategory }));
  } catch (error) { return invalid(res, error); }
};
export const deleteProduct = async (req, res) => {
  if (!idOf(req.params.id)) return res.status(400).json({ error: 'ID inválido' });
  try { const item = await Product.findByPk(req.params.id); if (!item) return res.status(404).json({ error: 'Producto no encontrado' }); await item.destroy(); return res.status(204).send(); }
  catch (error) { return invalid(res, error); }
};
