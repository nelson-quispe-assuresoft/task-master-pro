# TaskMaster Pro — SaaS Microservice MVP Development Plan

## 🎯 Project Overview

**Project:** TaskMaster Pro — A corporate task management tool MVP  
**Scenario:** You are a freelance developer launching a professional-grade task management API.  
**Goal:** Demonstrate the ability to design professional architecture, business logic, and database using Cursor AI.

## 💻 Tech Stack

| Layer        | Technology       | Purpose                           |
|-------------|-----------------|-----------------------------------|
| Language     | TypeScript       | Strong typing, professional code  |
| Runtime      | Node.js          | Server-side JavaScript            |
| Framework    | Express          | REST API framework                |
| ORM          | Prisma           | Type-safe database access         |
| Database     | SQLite           | Zero-config local database        |
| Validation   | Zod              | Runtime request validation        |
| Testing      | Jest + Supertest | Unit & integration testing        |

## 🏗️ Architecture — Clean Architecture

```
src/
├── domain/           # Entities, value objects, interfaces (zero dependencies)
│   ├── entities/
│   ├── enums/
│   └── repositories/
├── application/      # Use cases / services (depends only on domain)
│   └── use-cases/
├── infrastructure/   # Prisma client, repository implementations
│   ├── database/
│   └── repositories/
├── presentation/     # Express routes, controllers, middleware
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   └── schemas/
└── shared/           # Cross-cutting: errors, utils, types
    └── errors/
```

**Principles:**
- Dependencies point inward (presentation → application → domain)
- Domain layer has **zero** external dependencies
- Infrastructure implements domain interfaces (Dependency Inversion)
- No `any` types — strict TypeScript throughout

---

## 📋 Step-by-Step Implementation Plan

### STEP 0 — Project Scaffolding & Cursor Rules

#### Todo: `project-init`
**Goal:** Initialize the Node.js project with TypeScript and all dependencies.

**Actions:**
1. Run `npm init -y` in the project root
2. Install production dependencies:
   - `express` — Web framework
   - `@prisma/client` — Database ORM client
   - `zod` — Schema validation
   - `cors` — Cross-origin support
   - `dotenv` — Environment variables
   - `uuid` — UUID generation
3. Install dev dependencies:
   - `typescript`, `ts-node`, `@types/express`, `@types/node`, `@types/cors`, `@types/uuid`
   - `jest`, `ts-jest`, `@types/jest`, `supertest`, `@types/supertest`
   - `prisma`, `nodemon`, `eslint`
4. Create `tsconfig.json` with strict mode enabled
5. Create the full folder structure under `src/`
6. Add npm scripts: `dev`, `build`, `start`, `test`, `lint`
7. Create `.env` with `DATABASE_URL` and `PORT`
8. Create `.gitignore`

#### Todo: `cursor-rules`
**Goal:** Create `.cursorrules` file defining project conventions for Cursor AI.

**Rules to include:**
- Use Clean Architecture — keep layers decoupled
- Strong typing: no `any`, enable all strict TypeScript options
- Professional documentation: JSDoc on all public functions and classes
- Naming conventions: camelCase (variables/functions), PascalCase (types/classes/interfaces), kebab-case (file names)
- Error handling: always use custom error classes, never throw raw strings
- All API responses follow a consistent JSON structure

---

### STEP 1 — Data Modeling (Prisma + SQLite)

#### Todo: `prisma-setup`
**Goal:** Initialize Prisma with SQLite and define the Task data model.

**Actions:**
1. Run `npx prisma init --datasource-provider sqlite`
2. Define the Task model in `prisma/schema.prisma`:

```prisma
enum TaskStatus {
  PENDING
  IN_PROGRESS
  COMPLETED
}

model Task {
  id          String     @id @default(uuid())
  title       String
  description String?
  status      TaskStatus @default(PENDING)
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
}
```

3. Run `npx prisma migrate dev --name init` to create the database
4. Run `npx prisma generate` to generate the type-safe client

---

### STEP 2 — Domain Layer

#### Todo: `domain-entities`
**Goal:** Define core business types with zero external dependencies.

**Files to create:**
- `src/domain/enums/TaskStatus.ts` — TaskStatus enum (`PENDING`, `IN_PROGRESS`, `COMPLETED`)
- `src/domain/entities/Task.ts` — Task entity interface with all fields
- `src/domain/repositories/ITaskRepository.ts` — Repository contract:
  - `create(data): Promise<Task>`
  - `findAll(): Promise<Task[]>`
  - `findById(id): Promise<Task | null>`
  - `update(id, data): Promise<Task>`
  - `delete(id): Promise<void>`
  - `findByStatus(status): Promise<Task[]>`

---

### STEP 3 — Infrastructure Layer

#### Todo: `infra-prisma-repo`
**Goal:** Implement the repository interface using Prisma.

**Files to create:**
- `src/infrastructure/database/prisma-client.ts` — Singleton Prisma client instance
- `src/infrastructure/repositories/PrismaTaskRepository.ts` — Implements `ITaskRepository` with all CRUD methods and status filtering

---

### STEP 4 — Application Layer (Use Cases)

#### Todo: `app-use-cases`
**Goal:** Create use-case classes that encapsulate business logic.

**Use cases to create in `src/application/use-cases/`:**

| Use Case              | Description                                        |
|-----------------------|----------------------------------------------------|
| `CreateTask`          | Validates input, creates a new task with PENDING status |
| `GetAllTasks`         | Returns all tasks from the database                |
| `GetTaskById`         | Returns a single task or throws `NotFoundError`    |
| `UpdateTask`          | Partial update of task fields (title, description, status) |
| `DeleteTask`          | Deletes a task or throws `NotFoundError`           |
| `FilterTasksByStatus` | Returns tasks filtered by a specific status value  |

Each use case:
- Receives `ITaskRepository` via constructor injection
- Has a single `execute()` method
- Throws custom errors (never raw strings)

---

### STEP 5 — Presentation Layer (Express API)

#### Todo: `api-validation`
**Goal:** Define Zod schemas for request body validation.

**File:** `src/presentation/schemas/task-schemas.ts`
- `createTaskSchema` — title (required, min 1 char), description (optional), status (optional, default PENDING)
- `updateTaskSchema` — all fields optional (partial update)
- `statusParamSchema` — validates status enum from URL params

#### Todo: `api-middleware`
**Goal:** Create reusable Express middleware.

**Files:**
- `src/presentation/middleware/error-handler.ts` — Global error handler that catches all errors and returns structured JSON:
  ```json
  { "success": false, "error": { "message": "...", "statusCode": 400 } }
  ```
- `src/presentation/middleware/validate-request.ts` — Generic Zod validation middleware for body/params/query
- `src/shared/errors/AppError.ts` — Base error class with statusCode
- `src/shared/errors/NotFoundError.ts` — 404 error
- `src/shared/errors/ValidationError.ts` — 400 error

#### Todo: `api-controllers`
**Goal:** Create controller that bridges HTTP requests to use cases.

**File:** `src/presentation/controllers/TaskController.ts`

Methods:
- `create(req, res, next)` — POST handler
- `getAll(req, res, next)` — GET all handler
- `getById(req, res, next)` — GET by ID handler
- `update(req, res, next)` — PUT handler
- `delete(req, res, next)` — DELETE handler
- `filterByStatus(req, res, next)` — GET by status handler

All responses follow a consistent format:
```json
{ "success": true, "data": { ... } }
```

#### Todo: `api-routes`
**Goal:** Define RESTful routes.

**File:** `src/presentation/routes/task-routes.ts`

| Method   | Endpoint                    | Description          |
|----------|-----------------------------|----------------------|
| `POST`   | `/api/tasks`                | Create a new task    |
| `GET`    | `/api/tasks`                | List all tasks       |
| `GET`    | `/api/tasks/:id`            | Get task by ID       |
| `PUT`    | `/api/tasks/:id`            | Update a task        |
| `DELETE` | `/api/tasks/:id`            | Delete a task        |
| `GET`    | `/api/tasks/status/:status` | Filter by status     |

#### Todo: `api-server`
**Goal:** Create the Express application and entry point.

**Files:**
- `src/server.ts` — App configuration:
  - CORS middleware
  - JSON body parser
  - Mount task routes
  - Global error handler (last middleware)
- `src/index.ts` — Entry point:
  - Load `.env`
  - Start server on configurable port (default 3000)
  - Log startup message

---

### STEP 6 — Testing

#### Todo: `test-setup`
**Goal:** Configure Jest for TypeScript testing.

**Files:**
- `jest.config.ts` — ts-jest config with module path aliases
- Test directory structure: `tests/unit/`, `tests/integration/`

#### Todo: `test-unit`
**Goal:** Unit tests for all use cases using mocked repositories.

**Tests in `tests/unit/`:**
- `create-task.test.ts` — Tests CreateTask with valid/invalid input
- `get-all-tasks.test.ts` — Tests GetAllTasks returns array
- `get-task-by-id.test.ts` — Tests found and not-found scenarios
- `update-task.test.ts` — Tests partial updates and not-found
- `delete-task.test.ts` — Tests successful delete and not-found
- `filter-tasks-by-status.test.ts` — Tests filtering by each status

#### Todo: `test-integration`
**Goal:** End-to-end API tests using supertest.

**Tests in `tests/integration/`:**
- `task-api.test.ts` — Full lifecycle:
  1. Create a task → 201
  2. Get all tasks → 200, array includes created task
  3. Get task by ID → 200
  4. Update task status → 200
  5. Filter by status → 200, correct results
  6. Delete task → 204
  7. Get deleted task → 404
  8. Invalid input → 400 with validation errors

---

### STEP 7 — Documentation & Deliverables

#### Todo: `readme`
**Goal:** Create a professional README.md.

**Sections:**
1. **Project Title & Description** — What TaskMaster Pro is
2. **Tech Stack** — Table of technologies used
3. **Architecture** — Clean Architecture diagram (text-based)
4. **Getting Started** — Prerequisites, installation, running
5. **API Reference** — Table of all endpoints with request/response examples
6. **Testing** — How to run unit and integration tests
7. **Cursor AI Prompts Used** — Document all prompts used during development
8. **Project Structure** — Directory tree

---

## 🔗 Dependency Graph

```
project-init
  └─► cursor-rules
        └─► prisma-setup
              └─► domain-entities
                    └─► infra-prisma-repo
                          └─► app-use-cases
                                ├─► api-validation ─► api-controllers ─► api-routes ─► api-middleware ─► api-server
                                └─► test-setup
                                      ├─► test-unit
                                      └─► test-integration (also depends on api-server)

readme (depends on: api-server + test-integration)
plan-folder (no code dependencies)
```

---

## 📤 Final Deliverables Checklist

- [ ] Source code in GitHub repository
- [ ] `.cursorrules` file with project conventions
- [ ] `README.md` with setup instructions, API reference, and Cursor AI prompts
- [ ] `plan/` folder with this development plan
- [ ] All tests passing (unit + integration)
- [ ] Short video (1 min) showing Cursor AI bug-fixing workflow

---

## 📝 Notes & Conventions

- **No `any` types** — enforced via `tsconfig.json` strict mode
- **Custom error classes** — `AppError`, `NotFoundError`, `ValidationError` in `src/shared/errors/`
- **Environment variables** — `.env` for `DATABASE_URL` and `PORT`
- **Consistent API responses** — `{ success: boolean, data?: T, error?: { message, statusCode } }`
- **SQLite** — zero configuration, perfect for MVP; database file at `prisma/dev.db`
- **Prisma** — handles migrations, type generation, and query building
