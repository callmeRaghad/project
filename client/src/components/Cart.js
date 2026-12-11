
import { useEffect } from "react";
import { Container, Button } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { addOrder } from "../Feature/OrderSlice";
import { clearCart, getCart, clearDatabaseCart } from "../Feature/ProductSlice";
import Location from "./Location";
import { useState } from "react";

const Cart = () => {

    const cartItems = useSelector((state) => state.vinyls.cart);
    const email = useSelector((state) => state.users.user.email);
    const name = useSelector((state) => state.users.user.name);

    const dispatch = useDispatch();

    // Get cart from database
    useEffect(() => {
        if (email) {
            dispatch(getCart(email));
        } else {
            dispatch(clearCart());
        }
    }, [email, dispatch]);

    const [customerLocation, setCustomerLocation] = useState({});


    const total = cartItems.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

    const discount = total * 0.10;
    const finalTotal = total - discount;

    const placeOrder = () => {
        try {
            const orderData = {
                customerName: name,
                email: email,
                location: customerLocation,
                products: cartItems.map((item) => ({
                    productId: item.productId,
                    title: item.title,
                    price: item.price,
                    images: item.images,
                    quantity: item.quantity
                })),
                total: Number(finalTotal.toFixed(3))
            };

            dispatch(addOrder(orderData));
            dispatch(clearDatabaseCart(email));
            dispatch(clearCart());
            alert("Order placed successfully!");

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <Container className="products-container">

            <h2 className="shopping-title mb-3">
                Shopping Cart
            </h2>

            <Location setCustomerLocation={setCustomerLocation} />

            <hr />

            <h5>Selected Products</h5>

            {cartItems.map((item) => (
                <div key={item._id} className="border rounded p-3 mb-2">

                    <p>Product: {item.title}</p>

                    <p>Price: {item.price} OMR</p>

                    <p>Quantity: {item.quantity}</p>

                    <p>
                        Subtotal: {(Number(item.price) * item.quantity).toFixed(2)} OMR
                    </p>

                </div>
            ))}

            <h5>Subtotal: {total.toFixed(2)} OMR</h5>

            <h5>Discount Amount: {discount.toFixed(2)} OMR</h5>

            <h5>
                Total: {finalTotal.toFixed(2)} OMR
            </h5>

            <Button
                color="success"
                onClick={placeOrder}
            >
                Place Order
            </Button>

        </Container>
    );
};

export default Cart;
