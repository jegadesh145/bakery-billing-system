const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((error) => {
    console.log(error);
});

const orderSchema = new mongoose.Schema({

    items: [
        {
            name: String,
            price: Number,
            quantity: Number,
        }
    ],

    totalAmount: Number,

});

const Order = mongoose.model("Order", orderSchema);

app.get("/", (req, res) => {
    res.send("Bakery Server Running");
});

app.post("/save-order", async (req, res) => {

    try {

        console.log(req.body);

        const newOrder = new Order(req.body);

        await newOrder.save();

        res.status(201).json({
            message: "Order Saved Successfully",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: error.message,
        });

    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});