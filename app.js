import express from "express";
import connectToDB from "./database/connection.js";
import cors from "cors";
import { PORT } from "./config/env.js";
import userRoute from "./routes/user.routes.js";
import log from "./middleware/loggin.js";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
// app.use(log)

// Routes
app.use('/api/', userRoute);

app.get("/", (req, res) => {
  res.send("Hello");
});

app.listen(PORT, async () => {
  console.log(`server running on http://localhost:${PORT}`);
  await connectToDB();
});
