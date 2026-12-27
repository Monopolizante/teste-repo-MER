CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE TABLE IF NOT EXISTS clientes(
	id_cliente UUID PRIMARY KEY NOT NULL UNIQUE DEFAULT uuid_generate_v4(),
	nome_cliente TEXT NOT NULL,
	email TEXT NOT NULL,
	senha TEXT,
	perfil TEXT NOT NULL DEFAULT 'cliente',
	cpf TEXT,
	telefone TEXT
);