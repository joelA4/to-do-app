const { Pool } = require('pg');
require('dotenv').config(); //Esto leera las vaeiables desde un archivo .env

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'todo_db',
    password: process.env.DB_PASSWORD,
    port: 5432,
});

module.exports = pool;