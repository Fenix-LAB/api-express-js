# Simple Express TypeScript API
Build a simple REST API with GraphQL using Express, TypeScript, Prisma and SQLite.

## Project Structure

```
api-express-js/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── dev.db
├── src/
│   ├── config/
│   │   ├── database.ts
│   │   └── swagger.config.ts
│   ├── controllers/
│   │   └── user.controller.ts
│   ├── routes/
│   │   ├── user.routes.ts
│   │   └── index.ts
│   ├── services/
│   │   └── user.service.ts
│   ├── graphql/
│   │   ├── schema.ts
│   │   ├── resolvers.ts
│   │   └── server.ts
│   └── index.ts
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
├── server.ts
└── README.md
```

## Project setup
```bash
npm install
```

## Database Setup with Prisma

### 1. Generate Prisma Client
```bash
npx prisma generate
```
This command generates the Prisma Client based on your schema.

### 2. Create the database and apply migrations
```bash
npx prisma migrate dev --name init
```
This command creates the SQLite database file and applies the initial migration.

### 3. View your database (optional)
```bash
npx prisma studio
```
This opens a visual editor for your database at http://localhost:5555

## Run the server
```bash
npm run start
```

## API Documentation

Once the server is running, you can access:

### REST API with Swagger
```
http://localhost:8080/docs
```
Interactive Swagger UI to test REST endpoints.

### GraphQL Playground (GraphiQL)
```
http://localhost:8080/graphql
```
Interactive GraphiQL interface to test GraphQL queries and mutations in real-time with autocomplete and documentation.

## Available Endpoints

### REST API Endpoints
All REST endpoints are prefixed with `/rest`

- `POST /rest/users` - Create a new user
- `GET /rest/users` - Get all users
- `GET /rest/users/:id` - Get user by ID
- `PUT /rest/users/:id` - Update user by ID
- `DELETE /rest/users/:id` - Delete user by ID

### GraphQL Examples

Open http://localhost:8080/graphql and try these queries:

#### Query - Get all users
```graphql
query {
  users {
    id
    name
  }
}
```

#### Query - Get user by ID
```graphql
query {
  user(id: 1) {
    id
    name
  }
}
```

#### Mutation - Create user
```graphql
mutation {
  createUser(name: "John Doe") {
    id
    name
  }
}
```

#### Mutation - Update user
```graphql
mutation {
  updateUser(id: 1, name: "Jane Doe") {
    id
    name
  }
}
```

#### Mutation - Delete user
```graphql
mutation {
  deleteUser(id: 1) {
    id
    name
  }
}
```

## Technologies Used

- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **Prisma** - Modern ORM for database operations
- **SQLite** - Lightweight database
- **GraphQL** - Query language for APIs
- **GraphiQL** - Interactive GraphQL playground
- **Swagger** - REST API documentation and testing
