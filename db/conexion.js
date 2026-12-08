import { Sequelize } from 'sequelize';
import { DB_CONNECTION, DB_USERNAME, DB_PASSWORD, DB_HOST, DB_PORT, DB_DATABASE } from '../config/config.js';
export const sequelize = new Sequelize(
    DB_DATABASE,
    DB_USERNAME,
    DB_PASSWORD,
    {
        host: DB_HOST,
        dialect: DB_CONNECTION || 'mysql',
        port: DB_PORT ? Number(DB_PORT) : undefined,
        logging: false
    }
);
