import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import connectDB from "./config/db";
import userRoutes from "./routes/userRoutes";
import path from "path";

dotenv.config();
connectDB();

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/", userRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () =>
  console.log(` Server running on http://localhost:${PORT}`)
);
