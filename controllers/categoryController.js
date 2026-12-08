import { Category, Product } from '../models/index.js';
import { ForeignKeyConstraintError, UniqueConstraintError, ValidationError } from 'sequelize';

const invalid = (res, error) => {
  if (error instanceof ValidationError || error instanceof UniqueConstraintError) {
    return res.status(400).json({ error: 'Datos de categoría inválidos', details: error.errors.map((item) => item.message) });
  }
  if (error instanceof ForeignKeyConstraintError) return res.status(409).json({ error: 'No se puede eliminar: la categoría tiene productos asociados' });
  console.error(error);
  return res.status(500).json({ error: 'Error interno del servidor' });
};
const idOf = (value) => /^\d+$/.test(String(value)) && Number(value) > 0;

export const listCategories = async (_req, res) => {
  try { res.json(await Category.findAll({ include: [{ model: Product, as: 'products' }], order: [['id', 'ASC']] })); }
  catch (error) { invalid(res, error); }
};
export const getCategory = async (req, res) => {
  if (!idOf(req.params.id)) return res.status(400).json({ error: 'ID inválido' });
  try {
    const category = await Category.findByPk(req.params.id, { include: [{ model: Product, as: 'products' }] });
    return category ? res.json(category) : res.status(404).json({ error: 'Categoría no encontrada' });
  } catch (error) { return invalid(res, error); }
};
export const createCategory = async (req, res) => {
  const { name, description = null } = req.body ?? {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100 || (description !== null && (typeof description !== 'string' || description.length > 500))) return res.status(400).json({ error: 'name (2-100 caracteres) y description (máximo 500) no son válidos' });
  try { return res.status(201).json(await Category.create({ name: name.trim(), description })); }
  catch (error) { return invalid(res, error); }
};
export const updateCategory = async (req, res) => {
  if (!idOf(req.params.id)) return res.status(400).json({ error: 'ID inválido' });
  const { name, description } = req.body ?? {};
  if (name === undefined && description === undefined) return res.status(400).json({ error: 'Envía name o description para actualizar' });
  if (name !== undefined && (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100)) return res.status(400).json({ error: 'name debe tener entre 2 y 100 caracteres' });
  if (description !== undefined && description !== null && (typeof description !== 'string' || description.length > 500)) return res.status(400).json({ error: 'description debe tener máximo 500 caracteres' });
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ error: 'Categoría no encontrada' });
    await category.update({ ...(name !== undefined && { name: name.trim() }), ...(description !== undefined && { description }) });
    return res.json(category);
  } catch (error) { return invalid(res, error); }
};
export const deleteCategory = async (req, res) => {
  if (!idOf(req.params.id)) return res.status(400).json({ error: 'ID inválido' });
  try {
    const category = await Category.findByPk(req.params.id);
    if (!category) return res.status(404).json({ error: 'Categoría no encontrada' });
    await category.destroy();
    return res.status(204).send();
  } catch (error) { return invalid(res, error); }
};
