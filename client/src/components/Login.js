
import React, { useEffect } from "react";
import { Container, Row, Col, Button, Form, Label, Input, FormGroup } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../Feature/UserSlice";
import { getCart } from "../Feature/ProductSlice";

const registerSchema = yup.object().shape({
    email: yup.string().required("Email is required").email("Enter a valid email"),
    password: yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
});

const Login = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const user = useSelector((state) => state.users.user);
    const isSuccess = useSelector((state) => state.users.isSuccess);
    const isError = useSelector((state) => state.users.isError);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(registerSchema)
    });

    const onSubmit = (data) => {
        console.log("Login data:", data);
        dispatch(loginUser(data));
    };

    useEffect(() => {
        if (isError) {
            navigate("/login");
        }

        if (isSuccess && user.email) {
            dispatch(getCart(user.email));
            navigate("/");
        }
    }, [user, isError, isSuccess, dispatch, navigate]);

    return (
        <Container fluid className="admin-login">

            <Form className="admin-login-form" onSubmit={handleSubmit(onSubmit)}>

                <Row className="justify-content-center">
                    <Col md={3}>
                        <h2 className="login-title">Login</h2>
                        <p>Welcome back to Vinyl & Vibes</p>
                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col md={3}>
                        <FormGroup>
                            <Label for="email">Email</Label>
                            <input className="form-control" type="email" placeholder="Email..." {...register("email")} />
                            <small className="text-danger">{errors.email?.message}</small>
                        </FormGroup>
                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col md={3}>
                        <FormGroup>
                            <Label for="password">Password</Label>
                            <input className="form-control" type="password" placeholder="Password..." {...register("password")} />
                            <small className="text-danger">{errors.password?.message}</small>
                        </FormGroup>
                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col md={3}>
                        <Button type="submit" className="login">
                            Login
                        </Button>
                    </Col>
                </Row>

            </Form>

            <Row className="justify-content-center">
                <Col md={3} className="text-center">

                    <p className="register-link">
                        Don't have an account? <Link to="/register">Sign Up</Link>
                    </p>

                    <p className="admin-link">
                        Are you an admin? <Link to="/admin/adminLogin">Admin Login</Link>
                    </p>

                </Col>
            </Row>

        </Container>
    );
};

export default Login;
