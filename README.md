# TaskMaster Pro — SaaS Microservice MVP

TaskMaster Pro is a professional-grade task management API built with a focus on Clean Architecture, strong typing, and professional engineering standards. This project serves as an MVP for a corporate task management tool.

## 🚀 Features

- **CRUD Operations**: Create, Read, Update, and Delete tasks.
- **Status Filtering**: Filter tasks by their current status (PENDING, IN_PROGRESS, COMPLETED).
- **Validation**: Strict request body and parameter validation using Zod.
- **Error Handling**: Consistent JSON error responses with custom error classes.
- **Clean Architecture**: Decoupled layers ensuring maintainability and testability.

## 🛠️ Tech Stack

| Layer          | Technology       | Purpose                           |
|----------------|-----------------|-----------------------------------|
| Language       | TypeScript       | Strong typing, professional code  |
| Runtime        | Node.js          | Server-side JavaScript            |
| Framework      | Express          | REST API framework                |
| ORM            | Prisma 7         | Type-safe database access         |
| Database       | SQLite (LibSQL)  | Local database with Driver Adapter|
| Validation     | Zod              | Runtime request validation        |
| Testing        | Jest + Supertest | Unit & integration testing        |

## 🏗️ Architecture

The project follows **Clean Architecture** principles:

- **Domain**: Core business logic (Entities, Enums, Repository Interfaces).
- **Application**: Use cases that encapsulate business rules.
- **Infrastructure**: Implementation of repository interfaces using Prisma and LibSQL.
- **Presentation**: Express routes, controllers, and middleware.
- **Shared**: Cross-cutting concerns like custom errors and utilities.

## 🏁 Getting Started

### Prerequisites

- Node.js (v20+)
- npm

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up the database:
   ```bash
   npx prisma migrate dev --name init
   ```
4. Create a `.env` file (optional, defaults provided):
   ```env
   PORT=3000
   DATABASE_URL="file:./dev.db"
   ```

### Running the Application

- **Development Mode**:
  ```bash
  npm run dev
  ```
- **Production Build**:
  ```bash
  npm run build
  npm start
  ```

## 🧪 Testing

The project includes exhaustive unit and integration tests.

- **Run all tests**:
  ```bash
  npm test
  ```

## 🤖 Cursor AI Prompts Used

This project was developed through an iterative process with Cursor AI using the following strategic prompts:

1. **The Architect's Blueprint**: 
   > "Generate a professional development plan for a Task Management SaaS Microservice MVP. Use Clean Architecture, Node.js, Express, Prisma with SQLite, and Zod. Ensure the plan includes project scaffolding, data modeling, and a full testing suite (Jest/Supertest)."

2. **The Foundation**: 
   > "Following the plan in `plan/plan.md`, initialize the project (Step 0) and set up the Prisma schema with the Task model (Step 1). Use strict TypeScript configurations and set up the Clean Architecture folder structure."

3. **Core Logic & Infrastructure**: 
   > "Implement the Domain and Infrastructure layers (Steps 2 & 3). Define the Task entity, TaskStatus enum, and ITaskRepository interface. Then, create the PrismaTaskRepository implementation. Remember: No 'any' types and point dependencies inward."

4. **API & Validation Completion**: 
   > "Complete the Application and Presentation layers (Steps 4 & 5). Create all use cases, Zod validation schemas, and Express controllers. Implement a global error handler for consistent JSON responses."

5. **Final Polish & Testing**: 
   > "Implement all unit and integration tests as defined in Step 6. Ensure 100% coverage of use cases and a full API lifecycle test. Finally, generate a professional README.md."

## 📚 API Reference

### Tasks

| Method   | Endpoint                    | Description          |
|----------|-----------------------------|----------------------|
| `POST`   | `/api/tasks`                | Create a new task    |
| `GET`    | `/api/tasks`                | List all tasks       |
| `GET`    | `/api/tasks/:id`            | Get task by ID       |
| `PUT`    | `/api/tasks/:id`            | Update a task        |
| `DELETE` | `/api/tasks/:id`            | Delete a task        |
| `GET`    | `/api/tasks/status/:status` | Filter by status     |

#### Example Request (Create Task)
```json
POST /api/tasks
{
  "title": "Finish MVP",
  "description": "Complete the TaskMaster Pro API"
}
```

#### Example Response
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Finish MVP",
    "description": "Complete the TaskMaster Pro API",
    "status": "PENDING",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

## 📝 License

This project is licensed under the ISC License.
