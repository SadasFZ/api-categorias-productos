import { DataTypes } from 'sequelize';
import { sequelize } from '../db/conexion.js';
import { Category } from './CategoryModel.js';

export const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(120), allowNull: false, validate: { notEmpty: true, len: [2, 120] } },
  description: { type: DataTypes.STRING(500), allowNull: true },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
  stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, validate: { min: 0, isInt: true } },
}, { tableName: 'products', timestamps: true, underscored: true });

Category.hasMany(Product, { as: 'products', foreignKey: { name: 'categoryId', allowNull: false }, onDelete: 'RESTRICT' });
Product.belongsTo(Category, { as: 'category', foreignKey: { name: 'categoryId', allowNull: false } });
