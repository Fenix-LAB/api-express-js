# Simple Express Typescript API
Build a simple REST API using Express and Typescript.

## Project setup
```
npm install
```

### Run
```
npm run start
```

# Structure folders:

```
/Users/chris/Documents/repositories/api-express-js/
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

## Database Setup with Prisma

### 1. Initialize Prisma (already done)
```bash
npx prisma init --datasource-provider sqlite
```
This command creates a `prisma` folder with a `schema.prisma` file and a `.env` file for database configuration.

### 2. Generate Prisma Client
```bash
npx prisma generate
```
This command generates the Prisma Client based on your schema.

### 3. Create the database and apply migrations
```bash
npx prisma migrate dev --name init
```
This command creates the SQLite database file and applies the initial migration.

### 4. View your database (optional)
```bash
npx prisma studio
```
This opens a visual editor for your database at http://localhost:5555

## API Documentation

Once the server is running, you can access:

### REST API with Swagger
```
http://localhost:8080/docs
```

### GraphQL Playground
```
http://localhost:8080/graphql
```

## Available Endpoints

### REST API Endpoints
All REST endpoints are prefixed with `/rest`

- `POST /rest/users` - Create a new user
- `GET /rest/users` - Get all users
- `GET /rest/users/:id` - Get user by ID
- `PUT /rest/users/:id` - Update user by ID
- `DELETE /rest/users/:id` - Delete user by ID

### GraphQL Endpoints

#### Queries
```graphql
# Get all users
query {
  users {
    id
    name
  }
}

# Get user by ID
query {
  user(id: 1) {
    id
    name
  }
}
```

#### Mutations
```graphql
# Create a new user
mutation {
  createUser(name: "John Doe") {
    id
    name
  }
}

# Update a user
mutation {
  updateUser(id: 1, name: "Jane Doe") {
    id
    name
  }
}

# Delete a user
mutation {
  deleteUser(id: 1) {
    id
    name
  }
}
```

