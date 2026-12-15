<h1 align="center">Documentação da API REST</h1>

<p align="center">
  <a href="../README.md">⬅ Voltar ao Início</a>
</p>

---

## 📌 Visão Geral

Documentação da API REST do **Passe Adiante** (NestJS, Prisma ORM e PostgreSQL), estruturada a partir dos módulos documentados com `@nestjs/swagger`: **users** (`/user`), **items** (`/items`) e **orders** (`/orders`).

- **URL base (local):** `http://localhost:3000`
- **Swagger UI (OpenAPI):** `http://localhost:3000/api`
- **Formato:** JSON (`Content-Type: application/json`)

---

## ⚠️ Códigos HTTP e Erros do Prisma

- `200 OK`: consulta ou atualização bem-sucedida.
- `201 Created`: recurso criado com sucesso.
- `204 No Content`: recurso removido com sucesso.
- `400 Bad Request`: falha de validação no payload enviado (DTO).
- `404 Not Found`: registro inexistente ou falha de referência em chave estrangeira.

---

## 👤 Módulo `users` (`/user`)

### 1. Criar Usuário
- **Rota:** `POST /user/create`
- **DTO de entrada:** `CreateUserDto` *(campos gerenciados pelo banco como `createdAt` e `updatedAt` não fazem parte da entrada)*
- **Exemplo de requisição:**
```json
{
  "name": "Maria Silva",
  "email": "mariasa.silva@email.com",
  "password": "SenhaSegura123",
  "type": "ADMIN",
  "phones": [
    "85999999999"
  ],
  "address": "Rua das Flores, 123 - Centro"
}
```
- **Respostas documentadas:** `201 Created`, `400 Bad Request`

### 2. Listar Usuários
- **Rota:** `GET /user/list`
- **Respostas documentadas:** `200 OK` com lista de usuários.

### 3. Buscar Usuário por ID
- **Rota:** `GET /user/:id`
- **Parâmetro:** `id` (`@ApiParam`)
- **Respostas documentadas:** `200 OK` com objeto requisitado, `404 Not Found`

### 4. Atualizar Usuário
- **Rota:** `PATCH /user/:id`
- **DTO de entrada:** `UpdateUserDto` *(campos opcionais via `PartialType` de `@nestjs/swagger`)*
- **Parâmetro:** `id` (`@ApiParam`)
- **Exemplo de requisição:**
```json
{
  "name": "Maria Silva A.",
}
```
- **Respostas documentadas:** `200 OK` com objeto atualizado, `400 Bad Request`, `404 Not Found`

### 5. Remover Usuário
- **Rota:** `DELETE /user/:id`
- **Parâmetro:** `id` (`@ApiParam`)
- **Respostas documentadas:** `204 No Content`, `404 Not Found`

---

## 📦 Módulo `items` (`/items`)

### 1. Criar Item
- **Rota:** `POST /items/create`
- **DTO de entrada:** `CreateItemDto`
- **Exemplo de requisição:**
```json
{
  "userId": "clx1234567890abcdef",
  "name": "Mochila escolar resistente",
  "description": "Mochila em ótimo estado, com zíperes funcionando perfeitamente",
  "category": "BOOK",
  "condition": "NEW",
  "availability": "AVAILABLE"
}
```
- **Respostas documentadas:** `201 Created` com objeto criado, `400 Bad Request`, `404 Not Found`

### 2. Listar Itens
- **Rota:** `GET /items/list`
- **Respostas documentadas:** `200 OK` com lista de itens

### 3. Buscar Item por ID
- **Rota:** `GET /items/:id`
- **Parâmetro:** `id` (`@ApiParam`)
- **Respostas documentadas:** `200 OK` com item requisitado, `404 Not Found`

### 4. Atualizar Item
- **Rota:** `PATCH /items/:id`
- **DTO de entrada:** `UpdateItemDto`
- **Exemplo de requisição:**
```json
{
  "condition": "OLD",
}
```
- **Parâmetro:** `id` (`@ApiParam`)
- **Respostas documentadas:** `200 OK` com objeto atualizado, `400 Bad Request`, `404 Not Found`

### 5. Remover Item
- **Rota:** `DELETE /items/:id`
- **Parâmetro:** `id` (`@ApiParam`)
- **Respostas documentadas:** `204 No Content`, `404 Not Found`

---

## 🧾 Módulo `orders` (`/orders`)

### 1. Criar Pedido
- **Rota:** `POST /orders/create`
- **DTO de entrada:** `CreateOrderDto` *(associa usuário solicitante e item solicitado, utilizando os valores válidos de `OrderStatus`)*
- **Exemplo de requisição:**
```json
{
  "userId": "clx1234567890user",
  "itemId": "clx1234567890item",
  "status": "PENDING"
}
```
- **Respostas documentadas:** `201 Created` com pedido criado, `400 Bad Request`, `404 Not Found` 

### 2. Listar Pedidos
- **Rota:** `GET /orders/list`
- **Respostas documentadas:** `200 OK` com lista de pedidos

### 3. Buscar Pedido por ID
- **Rota:** `GET /orders/:id`
- **Parâmetro:** `id` (`@ApiParam`)
- **Respostas documentadas:** `200 OK` com pedido solicitado, `404 Not Found`

### 4. Atualizar Pedido
- **Rota:** `PATCH /orders/:id`
- **DTO de entrada:** `UpdateOrderDto`
- **Exemplo de requisição:**
```json
{
  "status": "APPROVED"
}
```
- **Parâmetro:** `id` (`@ApiParam`)
- **Respostas documentadas:** `200 OK` com pedido atualizado, `400 Bad Request`, `404 Not Found`

### 5. Remover Pedido
- **Rota:** `DELETE /orders/:id`
- **Parâmetro:** `id` (`@ApiParam`)
- **Respostas documentadas:** `204 No Content`, `404 Not Found`