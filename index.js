import express from "express";
import cors from "cors";
import UserRouter from "./routes/userRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/users", UserRouter);

app.get("/", async (req, res) => {
  return res.json("shashank return");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
