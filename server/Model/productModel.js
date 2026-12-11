
import mongoose, { Types } from "mongoose";

const productSchema = mongoose.Schema({
    id: {
        type: Number,
        required: true,
    },
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    images: {
        type: String,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    format: {
        type: String,
        required: true
    },
    releaseDate: {
        type: Date,
        required: true
    },
    limitedEdition: {
        type: String,
        required: true
    }
    
});

const productModel = mongoose.model('productsInfos', productSchema);
export default productModel;
