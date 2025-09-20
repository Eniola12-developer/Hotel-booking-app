import hotelModel from "../models/hotelModels.js";
import { v2 as cloudinary } from "cloudinary";

// ✅ Add Hotel
const addHotel = async (req, res) => {
  try {
    const { name, price, description } = req.body;
    const image = req.file;
    let imgUrl = "https://via.placeholder.com/150";

    if (image) {
      const result = await cloudinary.uploader.upload(image.path, {
        folder: "hotels",
      });
      imgUrl = result.secure_url;
    }

    const hotelData = {
      name,
      description,
      price: Number(price),
      image: imgUrl,
      date: Date.now(),
    };

    const hotel = new hotelModel(hotelData);
    await hotel.save();

    res.status(201).json({
      success: true,
      message: "Hotel room added successfully",
      hotel,
    });
  } catch (error) {
    console.error("Add Hotel Error:", error);
    res.status(500).json({ success: false, message: "Error adding hotel room" });
  }
};

// ✅ List Hotels
const listHotel = async (req, res) => {
  try {
    const hotels = await hotelModel.find();
    res.json({ success: true, hotels });
  } catch (error) {
    console.error("List Hotel Error:", error);
    res.status(500).json({ success: false, message: "Error fetching hotels" });
  }
};

// ✅ Remove Hotel
const removeHotel = async (req, res) => {
  try {
    const { id } = req.params;
    await hotelModel.findByIdAndDelete(id);
    res.json({ success: true, message: "Hotel room removed" });
  } catch (error) {
    console.error("Remove Hotel Error:", error);
    res.status(500).json({ success: false, message: "Error removing hotel" });
  }
};

// ✅ Single Hotel
const singleHotel = async (req, res) => {
  try {
    const { id } = req.params;
    const hotel = await hotelModel.findById(id);
    if (!hotel) {
      return res
        .status(404)
        .json({ success: false, message: "Hotel not found" });
    }
    res.json({ success: true, hotel });
  } catch (error) {
    console.error("Single Hotel Error:", error);
    res.status(500).json({ success: false, message: "Error fetching hotel" });
  }
};

export { addHotel, listHotel, removeHotel, singleHotel };
