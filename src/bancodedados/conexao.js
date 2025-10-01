const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'dindin',
    password: 'admin',
    port: 5432,
});

const query = (text, params) => pool.query(text, params); //atalho para executar comandos dentro do banco de dados

module.exports = { query };