import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  image: { type: String },
  date: { type: Date, default: Date.now }
});

const hotelModel = mongoose.model("Hotel", hotelSchema);

export default hotelModel; // ✅ default export
