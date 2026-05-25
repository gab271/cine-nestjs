# Cine API - NestJS

API REST para gestionar películas y géneros cinematográficos, desarrollada con NestJS y Sequelize.

**Autor:** Gabriel Medina Hernández  
**Módulo:** Desarrollo de Software Web - 2º DAW

---

## Descripción

Esta API permite hacer un CRUD completo de películas y géneros. Cada película está relacionada con un género, de forma que cuando consultas una película también te devuelve los datos del género al que pertenece.

**Tecnologías usadas:**
- NestJS
- Sequelize + MySQL
- TypeScript

---

## Requisitos previos

- Node.js instalado
- MySQL instalado y corriendo
- Crear la base de datos `cine` en MySQL antes de arrancar

```sql
CREATE DATABASE cine;
```

---

## Instalación

```bash
npm install
```

Cambia las credenciales de la base de datos en `src/app.module.ts` si las tuyas son diferentes (username, password).

---

## Arrancar el servidor

```bash
# modo normal
npm run start

# modo desarrollo (recarga automática)
npm run start:dev
```

El servidor arranca en `http://localhost:3000`

---

## Endpoints disponibles

### Géneros (`/generos`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /generos | Obtener todos los géneros |
| GET | /generos/:id | Obtener un género por ID |
| POST | /generos | Crear un género |
| PATCH | /generos/:id | Actualizar un género |
| DELETE | /generos/:id | Eliminar un género |

**Ejemplo de body para POST/PATCH:**
```json
{
  "nombre": "Acción"
}
```

### Películas (`/peliculas`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /peliculas | Obtener todas las películas (incluye género) |
| GET | /peliculas/:id | Obtener una película por ID (incluye género) |
| POST | /peliculas | Crear una película |
| PATCH | /peliculas/:id | Actualizar una película |
| DELETE | /peliculas/:id | Eliminar una película |

**Ejemplo de body para POST/PATCH:**
```json
{
  "titulo": "El Padrino",
  "descripcion": "Una familia de la mafia italiana en Nueva York",
  "generoId": 1
}
```

---

## Relaciones

- Un **género** puede tener muchas **películas** (one-to-many)
- Una **película** pertenece a un **género** (many-to-one)

---

## Estructura del proyecto

```
src/
├── generos/
│   ├── dto/
│   │   ├── create-genero.dto.ts
│   │   └── update-genero.dto.ts
│   ├── entities/
│   │   └── genero.entity.ts
│   ├── generos.controller.ts
│   ├── generos.module.ts
│   └── generos.service.ts
├── peliculas/
│   ├── dto/
│   │   ├── create-pelicula.dto.ts
│   │   └── update-pelicula.dto.ts
│   ├── entities/
│   │   └── pelicula.entity.ts
│   ├── peliculas.controller.ts
│   ├── peliculas.module.ts
│   └── peliculas.service.ts
├── app.module.ts
└── main.ts
```
