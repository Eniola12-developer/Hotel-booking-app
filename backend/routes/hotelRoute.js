import express from "express";
import { addHotel, listHotel, removeHotel, singleHotel } from "../controllers/hotelController.js";

const router = express.Router();

router.post("/add", addHotel);
router.get("/list", listHotel);
router.delete("/:id", removeHotel);
router.get("/:id", singleHotel);

export default router;
