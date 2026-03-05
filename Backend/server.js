import express from "express"
import dotenv from "dotenv"
import connectDB from "./connectDB/connectDB.js"
import userRoute from "./Routes/user.route.js"
import cors from "cors"
import cookieParser from "cookie-parser"

dotenv.config()

const app = express()

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
)

app.use(express.json())
app.use(cookieParser())

app.use("/api", userRoute)

connectDB()

app.listen(2006, () => {
  console.log("Server running on port 2006")
})