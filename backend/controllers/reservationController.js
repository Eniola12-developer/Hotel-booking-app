import reservationModels from "../models/reservationModels.js";

// Create a new reservation
const CreateReservation = async (req, res) => {
  try {
    const { name, email, phone, checkin, checkout, guests, roomName, roomId } =
      req.body;

    // Validate required fields
    if (
      !name ||
      !email ||
      !phone ||
      !checkin ||
      !checkout ||
      !guests ||
      !roomName ||
      !roomId
    ) {
      return res.json({ success: false, message: "All fields are required" });
    }

    // Create reservation
    const newReservation = new reservationModels({
      name,
      email,
      phone,
      checkin,
      checkout,
      guests,
      roomName,
      roomId,
    });

    await newReservation.save();

    res.json({
      success: true,
      message: "Reservation created successfully",
      reservation: newReservation,
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error creating reservation" });
  }
};

// Get all reservations
const getAllReservation = async (req, res) => {
  try {
    const reservations = await reservationModels.find();
    res.json({ success: true, reservations });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error fetching reservations" });
  }
};

// Delete reservation by ID
const deleteReservation = async (req, res) => {
  try {
    const { id } = req.params;
    await reservationModels.findByIdAndDelete(id);

    res.json({ success: true, message: "Reservation deleted successfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error deleting reservation" });
  }
};

export { CreateReservation, getAllReservation, deleteReservation };
