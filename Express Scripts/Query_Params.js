import express from "express";
const app = express();

app.get("/search", (req, res) => {
    const {q, category} = req.query
    res.send(`Search Query: ${q} and Category: ${category || "none"} `)
})

app.listen(5000, () => console.log("Server is Listening..."));
