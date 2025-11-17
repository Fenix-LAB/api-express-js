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
│   ├── middlewares/
│   │   ├── error.middleware.ts
│   │   ├── validation.middleware.ts
│   │   └── index.ts
│   ├── utils/
│   │   ├── response.util.ts
│   │   └── validation.util.ts
│   ├── types/
│   │   └── tutorial.types.ts
│   └── index.ts
├── tests/
│   ├── controllers/
│   ├── services/
│   └── utils/
├── docs/
│   └── api.md
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── server.ts
└── README.md
```

## Init Prisma
```
npx prisma init --datasource-provider sqlite
```
This command creates a `prisma` folder with a `schema.prisma` file and a `.env` file for database configuration.

