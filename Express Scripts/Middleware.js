import express from "express";
const app = express();

app.use(express.json())

app.use(express.urlencoded({extended: true}))

app.use(express.static("Public"))

app.get("/api/user", (req, res) => {
    console.log(req.body)
    res.status(201).json({message: "User is Created", user: req.body})
})

app.listen(5000, () => console.log("Server is Listening..."));
