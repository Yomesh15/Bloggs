import express from "express"
import { createUser, getDetails, loginUser, saveGmail } from "../Controllers/user.controller.js"

const router = express.Router()


router.post("/register", createUser)
router.post("/login", loginUser)
router.post("/savemail", saveGmail)
router.get("/getname", getDetails)


export default router