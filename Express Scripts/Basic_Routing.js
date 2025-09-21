import express from "express";
const app = express();

app.get('/', (req, res) => res.send("Get Request to the Homepage"));
app.post('/', (req, res) => res.send("Post Request to the Homepage"));
app.get("/about", (req, res) => res.send("About Page"));

app.use((req, res) => {
    res.status(404).send("404 - Error");
});

app.listen(5000, () => console.log("Server is Listening..."));
