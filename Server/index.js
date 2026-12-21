import "dotenv/config"; // must be first, so other files can read .env
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRoutes from "./Routes/userRoute.js";
import authRoutes from "./Routes/authRoute.js";
import productRoutes from "./Routes/productRoute.js";
import cartRoutes from "./Routes/cartRoute.js";
import orderRoutes from "./Routes/orderRoute.js";
import connectDB from "./Database/config.js";

connectDB();

const app = express();

const allowedOrigins = [process.env.CLIENT_URL].filter(Boolean);

// allow any localhost port, only during development
if (process.env.NODE_ENV !== "production") {
  allowedOrigins.push(/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/);
}

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Backend running successfully ✅" });
});

// ROUTES
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/product", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/order", orderRoutes);

// global error handler
app.use((err, req, res, next) => {
  let status = err.statusCode || 500;
  if (err.name === "MulterError") {
    status = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
  }
  const msg = err.message || "Internal Server Error";
  res.status(status).json({ success: false, status, msg });
});

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server Running on PORT ${PORT}`));
}

export default app;