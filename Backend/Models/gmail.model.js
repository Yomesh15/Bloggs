import mongoose from "mongoose"

const gmailSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    }
})

const GmailModel = mongoose.model("Gmail", gmailSchema)

export default GmailModel