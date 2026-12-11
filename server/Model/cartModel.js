import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    productId: String,
    title: String,
    price: Number,
    images: String,
    quantity: Number
});

const cartModel = mongoose.model('Cart', cartSchema);
export default cartModel;
