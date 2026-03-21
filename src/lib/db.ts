import { Database } from 'bun:sqlite';

// Isso cria o arquivo do banco se ele não existir
export const db = new Database('database.sqlite');

// Criamos a tabela de usuários (rodar isso uma vez na inicialização)
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'student'
  )
`);