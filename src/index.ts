import express from "express";
import authRoutes from "./routes/auth.routes";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/user.routes";
import productRoutes from "./routes/product.routes";
import cartRoutes from "./routes/cart.routes";
import orderRoutes from "./routes/order.routes";
import featuredRoutes from "./routes/featured.routes";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/featured", featuredRoutes);


app.get("/", (req, res) => {
  res.send("Ecommerce API running");
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
