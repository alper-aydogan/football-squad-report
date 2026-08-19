import express from "express";
import path from "path";
import { engine } from "express-handlebars";

import reportRoutes from "./routes/report.routes";

const app = express();

app.engine(
  "handlebars",
  engine({
    defaultLayout: "main",
  }),
);

app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "../views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

app.use("/", reportRoutes);

export default app;