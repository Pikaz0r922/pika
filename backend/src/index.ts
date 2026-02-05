import express from "express"

const app = express();
const PORT = 3000;

app.get("/", (req,res) => {
    res.send("hello worlddssidin auhgys")
})

app.listen(PORT, () => {
    console.log(`connect on port ${PORT}`)
})