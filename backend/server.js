const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const userRoutes = require("./routes/users");
const contactRoutes = require("./routes/contact");

const app = express();

app.use(cors());

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(userRoutes);
app.use(contactRoutes);

app.get("/", function (req, res) {
    res.send("Kalis Meal Backend Running!");
});

app.listen(3000, function () {
    console.log("Server running on port 3000");
});