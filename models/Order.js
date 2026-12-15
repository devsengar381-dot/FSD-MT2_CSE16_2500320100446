const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    userName: String,
    products: Array,
    totalAmount: Number,
    orderStatus: {
        type: String,
        default: "Pending"
    },
    orderDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Order", orderSchema);