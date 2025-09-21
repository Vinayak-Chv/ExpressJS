import express from "express";
import path from "path";
import { fileURLToPath } from "url";
const app = express();

app.use(express.static("public"))

app.use("/static", express.static("public"))

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use("/assets", express.static(path.join(__dirname, "public")))

app.get("/custom", (req, res) => {
    res.send(`
        <h1>Hello World</h1>
        <h2>Hello World</h2>
        <h3>Hello World</h3>
        <h4>Hello World</h4>
        <h5>Hello World</h5>
        <h6>Hello World</h6>
        `)
})

app.listen(5000, () => console.log("Server is Listening..."));
