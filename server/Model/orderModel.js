
import mongoose from "mongoose";

const OrderSchema = mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    location: {
        ip: String,
        country: String,
        region: String
    },
    products: [{
        productId: String,
        title: String,
        price: Number,
        images: String,
        quantity: Number
    }],
    total: {
        type: Number,
        required: true
    },
    orderDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        default: "Pending"
    }
});

const OrderModel = mongoose.model('orders', OrderSchema);

export default OrderModel;
