import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import productModel from './Model/productModel.js';
import userModel from './Model/userModel.js';
import bcrypt from 'bcrypt';
import OrderModel from "./Model/orderModel.js";
import cartModel from './Model/cartModel.js';

import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const connectionString = `mongodb+srv://${process.env.MONGO_USERNAME}:${process.env.MONGO_PASSWORD}@${process.env.MONGO_CLUSTER}/${process.env.MONGO_DATABASE}?retryWrites=true&w=majority&appName=Cluster0`;

mongoose.connect(connectionString);


app.post('/manageProduct', async(req,res) => {
    try{
        const id = req.body.id;
        const title = req.body.title;
        const price = req.body.price;
        const images = req.body.images;
        const genre = req.body.genre;
        const format = req.body.format;
        const releaseDate = req.body.releaseDate;
        const limitedEdition = req.body.limitedEdition;

        const product = new productModel({
            id : id,
            title: title,
            price : price,
            images : images,
            genre : genre,
            format : format,
            releaseDate : releaseDate,
            limitedEdition : limitedEdition
        });

        await product.save();
        res.send({product: product, msg: "Added.."});

    } catch(error){
        res.status(500).json({error: error.message});
    }
});


app.post('/registerUser', async(req, res) => {
    try {
        const email = req.body.email;
        const name = req.body.name;
        const password = req.body.password;

        const existingUser = await userModel.findOne({ email: email });

        if (existingUser) {
            return res.status(400).json({ error: "Email already registered" });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const user = new userModel({
            email: email,
            name: name,
            password: hashedpassword
        });

        await user.save();

        res.status(201).send({
            user: user,
            msg: 'Registered Successfully..'
        });

    } catch(error) {
        console.log("Registration error:", error);
        res.status(500).json({error: error.message});
    }
});


app.post('/login', async(req,res) => {
    try{
        const {email, password} = req.body;
        const user = await userModel.findOne({email: email});

        if(!user) {
            return res.status(404).json({error: "User not found!"});
        }

        console.log(user);
        const passwordMatch = await bcrypt.compare(password, user.password);

        if(!passwordMatch) {
            return res.status(401).json({error: "Authentication Failed!"});
        }

        res.status(200).json({user, message: "Success."});

    } catch(error){
        res.status(500).json({error: error.message});
    }
});


app.post("/logout", async (req, res) => {
    res.status(200).json({ message: "Logged out successfully" });
});


app.post('/placeOrder', async(req, res) => {
    try {
        const order = new OrderModel({
            customerName: req.body.customerName,
            email: req.body.email,
            location: req.body.location,
            products: req.body.products,
            total: req.body.total
        });

        await order.save();

        res.send({
            order: order,
            msg: "Order added successfully"
        });

    } catch(error) {
        res.status(500).json({
            error: error.message
        });
    }
});

app.delete('/clearCart/:email', async (req, res) => {
    try {
        await cartModel.deleteMany({
            email: req.params.email
        });

        res.send({ msg: "Cart cleared successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT API - updateUser
app.put("/updateUser/:email", async (req, res) => {
    const email = req.params.email;
    const name = req.body.name;
    const password = req.body.password;

    try {
        const userToUpdate = await userModel.findOne({ email: email });

        if (!userToUpdate) {
            return res.status(404).json({ error: "User not found" });
        }

        userToUpdate.name = name;

        if (password) {
            userToUpdate.password = await bcrypt.hash(password, 10);
        }

        await userToUpdate.save();

        res.send({ user: userToUpdate, msg: "Updated." });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});


app.get('/getOrders', async(req, res) => {
    try {
        const orders = await OrderModel.find();

        res.send({
            orders: orders
        });

    } catch(error) {
        res.status(500).json({
            error: error.message
        });
    }
});


// Add product to shopping cart
app.post('/addToCart', async (req, res) => {
    try {
        console.log("Cart data:", req.body);

        const { email, productId, title, price, images, quantity } = req.body;

        let cartItem = await cartModel.findOne({
            email: email,
            productId: productId
        });

        if (cartItem) {
            cartItem.quantity += Number(quantity);
            await cartItem.save();

        } else {
            cartItem = new cartModel({
                email: email,
                productId: productId,
                title: title,
                price: price,
                images: images,
                quantity: Number(quantity)
            });

            await cartItem.save();
        }

        const cart = await cartModel.find({ email: email });

        res.send({
            cart: cart,
            msg: 'Product added to cart'
        });

    } catch (error) {
        console.log("Add to cart error:", error);

        res.status(500).json({
            error: error.message
        });
    }
});


// Get shopping cart
app.get('/getCart/:email', async (req, res) => {
    try {
        const cart = await cartModel.find({
            email: req.params.email
        });

        res.send({
            cart: cart
        });

    } catch (error) {
        console.log("Get cart error:", error);

        res.status(500).json({
            error: error.message
        });
    }
});


// Update Order Status
app.put('/updateOrder/:id', async (req, res) => {
    try {
        const order = await OrderModel.findByIdAndUpdate(
            req.params.id,
            {
                status: req.body.status
            },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.send({
            order: order,
            msg: "Order updated successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete Order
app.delete('/deleteOrder/:id', async (req, res) => {
    try {
        const order = await OrderModel.findByIdAndDelete(req.params.id);

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.send({
            msg: "Order deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Update Product
app.put("/updateProduct/:id", async (req, res) => {
    try {
        const product = await productModel.findOneAndUpdate(
            { id: req.params.id },
            {
                $set: {
                    title: req.body.title,
                    price: req.body.price,
                    images: req.body.images,
                    genre: req.body.genre,
                    format: req.body.format,
                    releaseDate: req.body.releaseDate,
                    limitedEdition: req.body.limitedEdition
                }
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        res.send({ product: product, msg: "Updated." });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});



// Delete Product
app.delete("/deleteProduct/:id", async (req, res) => {
    try {
        const product = await productModel.findOneAndDelete({
            id: req.params.id
        });

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.send({ msg: "Deleted." });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.get('/getProducts', async(req, res) => {
    try {
        const products = await productModel.find();

        res.send({
            products: products
        });

    } catch(error) {
        res.status(500).json({
            error: error.message
        });
    }
});


const port = process.env.PORT || 3001;

app.listen(port, () => {
    console.log(`You are connected at port: ${port}`);
});