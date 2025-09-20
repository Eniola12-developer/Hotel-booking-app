import express from "express"
import {CreateReservation, getAllReservation, deleteReservation} from "../controllers/reservationController.js"

const router = express.Router()

router.post('/create', CreateReservation)    
router.get('/get', getAllReservation)        
router.delete('/delete/:id', deleteReservation) 
export default router







