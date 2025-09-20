import express from "express"
import { adminLogin } from "../controllers/userControllers.js"

const userRouters = express.Router()

userRouters.post('/admin', adminLogin)

export default userRouters