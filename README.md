# API Usuarios Node.js + PostgreSQL

## Requisitos

- Node.js
- PostgreSQL

## Instalación

```bash
npm install
```

## Configurar la base de datos

Crear la base:

```sql
CREATE DATABASE usuarios_db;
```

Crear la tabla:

```sql
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50),
    correo VARCHAR(100),
    contraseña VARCHAR(100)
);
```

## Ejecutar

```bash
node server.js
```

Servidor disponible en:

http://localhost:3000