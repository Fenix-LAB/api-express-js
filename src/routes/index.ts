import { Router } from "express";
import userRoutes from "./user.routes";

export default class Routes {
  router = Router();

  constructor() {
    this.router.use("/users", userRoutes);
  }
}
