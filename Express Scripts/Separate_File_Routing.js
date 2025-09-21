// This is the routing in the Separate files but I have done it in the same cuz I have to use the React

import express from "express";
const app = express();
const router = express.Router()

router.use((req, res, next) => {
    console.log(`User Router Time: ${Date.now()}`)
    next()
})

app.get("/", (req, res) => {
    res.send("Home Page")
})

app.get("/user/:userId", (req, res) => {
    res.send(`User Id: ${req.params.id}`)
})

app.get("/product/:productId", (req, res) => {
    res.send(`Product Id: ${req.params.productId}`)
})

app.listen(5000, () => console.log("Server is Listening..."));