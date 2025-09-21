import express from "express";
const app = express();

app.get("/error", (req, res) => {
    throw new Error("Something went Wrong!!");
})

app.get("/async-error", (req, res, next) => {
    setTimeout(() => {
        try {
            const result = nonExistentError()
            res.send(result)
        }
        catch(error) {
            next(error)
        }
    }, 100);
})

app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).send("Something broke!")
})

app.listen(5000, () => console.log("Server is Listening..."));
