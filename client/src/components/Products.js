
import { useEffect } from "react";
import { Container, Row, Col, Button } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import wicked from '../images/wicked.jpg';
import olivia from '../images/thehungergames.webp';
import obsession from '../images/obsession.webp';
import twilight from '../images/twilight.jpg';
import re from '../images/residentevil.webp';
import callme from '../images/callmebyurname.jpeg';
import { addToCart, getProducts } from "../Feature/ProductSlice";

const Products = () => {
    const user = useSelector((state) => state.users.user);
    const productList = useSelector((state) => state.vinyls.value) || [];
    const mongoProducts = useSelector((state) => state.vinyls.databaseProducts) || [];
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getProducts());
    }, [dispatch]);

    const allProducts = [...productList, ...mongoProducts];

    const vinylProducts = allProducts.filter(
        (product) => product.genre !== "Soundtrack"
    );

    const soundtrackProducts = allProducts.filter(
        (product) => product.genre === "Soundtrack"
    );

    const handleAddToCart = (product) => {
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
                {vinylProducts.map((product) => (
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
                {[
                    { id: "wicked", title: "Wicked - SoundTrack", price: 23, images: wicked },
                    { id: "The Hunger Game", title: "The Hunger Game - SoundTrack", price: 24, images: olivia },
                    { id: "obsession", title: "Obsession - SoundTrack", price: 21, images: obsession },
                    { id: "twilight", title: "Twilight - SoundTrack", price: 20, images: twilight },
                    { id: "re", title: "Resident Evil - SoundTrack", price: 20, images: re },
                    { id: "cbyn", title: "Call Me By Your Name - SoundTrack", price: 21.5, images: callme }
                ].map((product) => (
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
                                    color="success"
                                    className="ms-2"
                                    onClick={() => handleAddToCart(product)}
                                >
                                    Add to Cart
                                </Button>
                            </div>
                        </div>
                    </Col>
                ))}

                {soundtrackProducts.map((product) => (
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
                                    color="success"
                                    className="ms-2"
                                    onClick={() => handleAddToCart(product)}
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

        </Container>
    );
};

export default Products;
