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
│   └── seed.ts
├── src/
│   ├── config/
│   │   ├── database.ts
│   │   └── swagger.config.ts
│   ├── controllers/
│   │   ├── tutorial.controller.ts
│   │   └── index.ts
│   ├── models/
│   │   └── index.ts (Prisma client)
│   ├── routes/
│   │   ├── tutorial.routes.ts
│   │   └── index.ts
│   ├── services/
│   │   ├── tutorial.service.ts
│   │   └── index.ts
│   ├── utils/
│   │   ├── response.util.ts
│   │   └── validation.util.ts
│   └── index.ts
├── tests/
│   ├── controllers/
│   ├── services/
│   └── utils/
├── .env
├── .env.example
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

Once the server is running, you can access the Swagger documentation at:
```
http://localhost:8080/docs
```

## Available Endpoints

- `POST /api/users` - Create a new user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user by ID
- `DELETE /api/users/:id` - Delete user by ID

