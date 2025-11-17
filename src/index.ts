import express, { Application } from "express";
import cors, { CorsOptions } from "cors";
import Routes from "./routes";
import { swaggerUi, specs } from "./config/swagger.config";

export default class Server {
  constructor(app: Application) {
    this.config(app);
    this.setupSwagger(app);
    new Routes(app);
  }

  private config(app: Application): void {
    const corsOptions: CorsOptions = {
      origin: "http://localhost:8080"
    };

    app.use(cors(corsOptions));
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
  }

  private setupSwagger(app: Application): void {
    app.use('/docs', swaggerUi.serve, swaggerUi.setup(specs));
  }
}
