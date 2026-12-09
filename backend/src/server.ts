import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db";
import authRouter from "./routes/auth.routes";
import customerRouter from "./routes/customer.routes";
import categoryRouter from "./routes/category.routes";
import productRouter from "./routes/product.routes";
import orderRouter from "./routes/order.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

if (!process.env.JWT_SECRET) {
  console.error("Startup failed: JWT_SECRET is missing");
  process.exit(1);
}

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "API is running" });
});

app.use("/api/auth", authRouter);
app.use("/api/customer", customerRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/products", productRouter);
app.use("/api/orders", orderRouter);

app.use(errorHandler);

const port = Number(process.env.PORT || 5000);

connectDB()
  .then(() => app.listen(port, () => console.log(`API running on ${port}`)))
  .catch((error) => {
    console.error("Startup failed:", error);
    process.exit(1);
  });
