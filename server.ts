import express, { Application } from "express";
import Server from "./src/index";

const app: Application = express();
const PORT: number = process.env.PORT ? parseInt(process.env.PORT, 10) : 8080;

async function startServer() {
  new Server(app);

  app
    .listen(PORT, "localhost", function () {
      console.log(`Server is running on port ${PORT}.`);
      // console.log(`REST API: http://localhost:${PORT}/rest/users`);
      // console.log(`GraphQL Playground: http://localhost:${PORT}/graphql`);
      // console.log(`Swagger Docs: http://localhost:${PORT}/docs`);
    })
    .on("error", (err: any) => {
      if (err.code === "EADDRINUSE") {
        console.log("Error: address already in use");
      } else {
        console.log(err);
      }
    });
}

startServer();
