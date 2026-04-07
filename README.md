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
