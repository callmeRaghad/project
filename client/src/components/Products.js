
import { Container, Row, Col, Button } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import wicked from '../images/wicked.jpg';
import olivia from '../images/thehungergames.webp';
import obsession from '../images/obsession.webp';
import twilight from '../images/twilight.jpg';
import re from '../images/residentevil.webp';
import callme from '../images/callmebyurname.jpeg';
import { addToCart } from "../Feature/ProductSlice";

const Products = () => {
    const user = useSelector((state) => state.users.user);
    const productList = useSelector((state) => state.vinyls.value);
    const dispatch = useDispatch();

    const handleAddToCart = (product) => {
        if (!user || !user.email) {
            alert("Please login to add products to your cart.");
            return;
        }

        const cartData = {
            email: user.email,
            product: product,
            quantity: 1
        };

        dispatch(addToCart(cartData));
    };

    return (
        <Container className="products-container" fluid>

            <h2 className="shopping-title">Vinyl Collection</h2>

            <Row>
                {productList.map((product) => (

                    <Col md={4} sm={6} xs={12} key={product.id} className="mb-4">

                        <div className="product-card">

                            <img
                                src={product.images}
                                className="product-img"
                                alt={product.title}
                            />

                            <h5 className="product-title">{product.title}</h5>

                            <p className="product-price">{product.price} OMR</p>

                            <div className="product-actions">

                                <input
                                    type="number"
                                    min="1"
                                    defaultValue="1"
                                    className="qty_input"
                                />

                                <Button
                                    onClick={() => handleAddToCart(product)}
                                    color="success"
                                    className="ms-2"
                                >
                                    Add to Cart
                                </Button>

                            </div>
                        </div>

                    </Col>
                ))}
            </Row>

            <Row>
                <Col md={12} className="product-actions">
                    <Button color="success" className="ms-1">
                        View More Vinyls
                    </Button>
                </Col>
            </Row>

            <br /><br />

            <h2 className="shopping-title">Vinyl SoundTrack</h2>

            <Row>

                <Col md={4} sm={6} xs={12} className="mb-4">
                    <div className="product-card">

                        <img src={wicked} className="product-img" alt="Wicked" />

                        <h5 className="product-title">Wicked - SoundTrack</h5>

                        <p className="product-price">23 OMR</p>

                        <div className="product-actions">

                            <input type="number" min="1" defaultValue="1" className="qty_input" />

                            <Button
                                color="success"
                                className="ms-2"
                                onClick={() => handleAddToCart({
                                    id: "wicked",
                                    title: "Wicked - SoundTrack",
                                    price: 23,
                                    images: wicked
                                })}
                            >
                                Add to Cart
                            </Button>

                        </div>
                    </div>
                </Col>

                <Col md={4} sm={6} xs={12} className="mb-4">
                    <div className="product-card">

                        <img src={olivia} className="product-img" alt="The Hunger Games" />

                        <h5 className="product-title">The Hunger Game - SoundTrack</h5>

                        <p className="product-price">24 OMR</p>

                        <div className="product-actions">

                            <input type="number" min="1" defaultValue="1" className="qty_input" />

                            <Button
                                color="success"
                                className="ms-2"
                                onClick={() => handleAddToCart({
                                    id: "The Hunger Game",
                                    title: "The Hunger Game - SoundTrack",
                                    price: 24,
                                    images: olivia
                                })}
                            >
                                Add to Cart
                            </Button>

                        </div>
                    </div>
                </Col>

                <Col md={4} sm={6} xs={12} className="mb-4">
                    <div className="product-card">

                        <img src={obsession} className="product-img" alt="Obsession" />

                        <h5 className="product-title">Obsession - SoundTrack</h5>

                        <p className="product-price">21 OMR</p>

                        <div className="product-actions">

                            <input type="number" min="1" defaultValue="1" className="qty_input" />

                            <Button
                                color="success"
                                className="ms-2"
                                onClick={() => handleAddToCart({
                                    id: "obsession",
                                    title: "Obsession - SoundTrack",
                                    price: 21,
                                    images: obsession
                                })}
                            >
                                Add to Cart
                            </Button>

                        </div>
                    </div>
                </Col>

            </Row>

            <Row>

                <Col md={4} sm={6} xs={12} className="mb-4">
                    <div className="product-card">

                        <img src={twilight} className="product-img" alt="Twilight" />

                        <h5 className="product-title">Twilight - SoundTrack</h5>

                        <p className="product-price">20 OMR</p>

                        <div className="product-actions">

                            <input type="number" min="1" defaultValue="1" className="qty_input" />

                            <Button
                                color="success"
                                className="ms-2"
                                onClick={() => handleAddToCart({
                                    id: "twilight",
                                    title: "Twilight - SoundTrack",
                                    price: 20,
                                    images: twilight
                                })}
                            >
                                Add to Cart
                            </Button>

                        </div>
                    </div>
                </Col>

                <Col md={4} sm={6} xs={12} className="mb-4">
                    <div className="product-card">

                        <img src={re} className="product-img" alt="Resident Evil" />

                        <h5 className="product-title">Resident Evil - SoundTrack</h5>

                        <p className="product-price">20 OMR</p>

                        <div className="product-actions">

                            <input type="number" min="1" defaultValue="1" className="qty_input" />

                            <Button
                                color="success"
                                className="ms-2"
                                onClick={() => handleAddToCart({
                                    id: "re",
                                    title: "Resident Evil - SoundTrack",
                                    price: 20,
                                    images: re
                                })}
                            >
                                Add to Cart
                            </Button>

                        </div>
                    </div>
                </Col>

                <Col md={4} sm={6} xs={12} className="mb-4">
                    <div className="product-card">

                        <img src={callme} className="product-img" alt="Call Me By Your Name" />

                        <h5 className="product-title">Call Me By Your Name - SoundTrack</h5>

                        <p className="product-price">21.5 OMR</p>

                        <div className="product-actions">

                            <input type="number" min="1" defaultValue="1" className="qty_input" />

                            <Button
                                color="success"
                                className="ms-2"
                                onClick={() => handleAddToCart({
                                    id: "cbyn",
                                    title: "Call Me By Your Name - SoundTrack",
                                    price: 21.5,
                                    images: callme
                                })}
                            >
                                Add to Cart
                            </Button>

                        </div>
                    </div>
                </Col>

            </Row>

            <Row>
                <Col md={12} className="product-actions">
                    <Button color="success" className="ms-1">
                        View More Vinyls
                    </Button>
                </Col>
            </Row>

        </Container>
    );
};

export default Products;
