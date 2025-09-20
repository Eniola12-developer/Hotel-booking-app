
import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true,
    trim: true
  },
  email: { 
    type: String, 
    required: true,
    trim: true
  },
  phone: { 
    type: String, 
    required: true,
    trim: true
  }, 
  checkin: { 
    type: String, 
    required: true,
    trim: true
  },
  checkout: {  // Added this missing field
    type: String, 
    required: true,
    trim: true
  },
  guests: {  // Changed from 'guest' to 'guests'
    type: Number,  // Changed from String to Number
    required: true
  },
  roomName: {
    type: String, 
    required: true,
    trim: true
  },
  roomId: {
    type: String, 
    required: true,
    trim: true
  },
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

export default mongoose.model('Reservation', reservationSchema);