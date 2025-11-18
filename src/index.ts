import express, { Application } from "express";
import cors, { CorsOptions } from "cors";
import helmet from "helmet";
import Routes from "./routes";
import { swaggerUi, specs } from "./config/swagger.config";
import { setupGraphQL } from "./graphql/server";

export default class Server {
  constructor(app: Application) {
    this.config(app);
    this.setupSwagger(app);
    this.routerConfig(app);
    this.setupGraphQLServer(app);
  }

  private config(app: Application): void {
    const corsOptions: CorsOptions = {
      origin: "http://example.com",
      methods: ["GET", "POST", "PUT", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: true
    };

    app.use(cors(corsOptions));
    app.use(
      helmet({
        contentSecurityPolicy: false,
        crossOriginEmbedderPolicy: false,
      })
    );
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
  }

  private setupSwagger(app: Application): void {
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(specs));
  }

  private routerConfig(app: Application): void {
    app.use('/rest', new Routes().router);
  }

  private setupGraphQLServer(app: Application): void {
    setupGraphQL(app);
  }
}
