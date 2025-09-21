import express from "express";
const app = express();

app.use((req, res, next) => {
    console.log("Middleware 1: Always runs")
    next()
})

app.use((req, res, next) => {
    console.log("Middleware 2: Always runs too")
    next()
})


app.get("/", (req, res) => {
    res.send("Hello World")
})

app.listen(5000, () => console.log("Server is Listening..."));
