import express from "express";
const app = express();

app.get("/", (req, res) => res.send("Give the Details"))

app.get("/user/:userId/book/:bookId", (req, res) => {
    res.send(`User Id: ${req.params.userId} and Book Id: ${req.params.bookId}`)
})

app.listen(5000, () => console.log("Server is Listening..."));
