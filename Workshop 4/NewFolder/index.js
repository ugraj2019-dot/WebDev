import express from "express";
import { loggers } from "./Middleware/loggers.js";
import studentRoutes from "./Routes/StudentRoutes.js";

const app = express();
const PORT = 3000;

app.use(loggers);
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/students", studentRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});