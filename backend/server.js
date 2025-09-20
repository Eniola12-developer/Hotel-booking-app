// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import connectDB from "./config/mongodb.js";
// import connectCloudinary from "./config/cloduinary.js"; // ✅ fixed import
// import hotelRouter from "./routes/hotelRoute.js";
// import reservationRoute from "./routes/reservationRoute.js";
// import userRouters from "./routes/userRoute.js";

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 4000;

// // ✅ Connect to MongoDB
// connectDB();

// // ✅ Connect to Cloudinary
// connectCloudinary();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/hotel", hotelRouter);
// app.use("/api/reservation", reservationRoute);
// app.use("/api/user", userRouters);

// app.get("/", (req, res) => {
//   res.send("API is working...");
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloduinary.js";
import hotelRouter from "./routes/hotelRoute.js";
import reservationRouter from "./routes/reservationRoute.js";
import userRouter from "./routes/userRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// ✅ Connect to MongoDB
connectDB();

// ✅ Connect to Cloudinary
connectCloudinary();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/hotel", hotelRouter);
app.use("/api/reservation", reservationRouter);
app.use("/api/user", userRouter);

app.get("/", (req, res) => {
  res.send("API is working...");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
