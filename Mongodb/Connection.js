import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

let uri = process.env.MONGODB_URI

mongoose.connect(uri)
    .then(() => console.log("Database is connected"))
    .catch(err => console.log(err))