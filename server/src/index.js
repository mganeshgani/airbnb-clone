import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import listingsRouter from "./routes/listings.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/listings", listingsRouter);

app.get("/api/health", (_, res) => {
  res.json({ status: "API up 🎉" });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});
