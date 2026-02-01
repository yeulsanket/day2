const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Sanket Yeul is my name and I am in 10th standard");
});

app.listen(3000, () => {
    console.log("Server chal raha hai");
});
