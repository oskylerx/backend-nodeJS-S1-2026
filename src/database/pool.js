import pg from 'pg';
import { env } from '../config/env.js';

const { Pool } = pg;

export const pool = new Pool({
  host: env.dbHost,
  port: env.dbPort,
  user: env.dbUser,
  password: env.dbPassword,
  database: env.dbName,
  ssl: env.dbSsl === 'true' ? { rejectUnauthorized: false } : false
});

pool.on('connect', () => {
  console.log('Base de datos conectada');
});

pool.on('error', (error) => {
  console.error('Error inesperado en PostgreSQL:', error);
});