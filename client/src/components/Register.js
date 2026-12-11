
import { Container, Row, Col, Button } from "reactstrap";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch } from "react-redux";
import { registerUser } from "../Feature/UserSlice";

const registerSchema = yup.object().shape({
    name: yup.string().required("Name is required").min(3, "Name must be at least 3 letters"),
    email: yup.string().required("Email is required").email("Enter a valid email"),
    password: yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
    confirmPassword: yup.string()
        .required("Please confirm your password")
        .oneOf([yup.ref("password")], "Passwords do not match"),
});

const Register = () => {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(registerSchema)
    });

    const dispatch = useDispatch();

    const postUser = (data) => {
        const postUser = {
            email: data.email,
            name: data.name,
            password: data.password
        };

        try {
            dispatch(registerUser(postUser));
            alert("Registered successfully!");
        } catch (error) {
            console.log("Registration error:", error);
            alert("Cannot register. Please try again.");
        }
    };

    return (
        <Container fluid className="admin-login">
            <form className="admin-login-form" onSubmit={handleSubmit(postUser)}>

                <Row className="justify-content-center">
                    <Col md={3}>
                        <h2 className="login-title">Register</h2>
                        <p>Join Vinyl & Vibes</p>
                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col md={3}>

                        <input
                            className="form-control"
                            placeholder="Name..."
                            {...register("name")}
                        />
                        <small className="text-danger">{errors.name?.message}</small>
                        <br /><br />

                        <input
                            className="form-control"
                            type="email"
                            placeholder="Email..."
                            {...register("email")}
                        />
                        <small className="text-danger">{errors.email?.message}</small>
                        <br /><br />

                        <input
                            className="form-control"
                            type="password"
                            placeholder="Password..."
                            {...register("password")}
                        />
                        <small className="text-danger">{errors.password?.message}</small>
                        <br /><br />

                        <input
                            className="form-control"
                            type="password"
                            placeholder="Confirm password..."
                            {...register("confirmPassword")}
                        />
                        <small className="text-danger">{errors.confirmPassword?.message}</small>
                        <br /><br />

                        <Button type="submit" className="login">
                            Register
                        </Button>

                    </Col>
                </Row>

                <Row className="justify-content-center">
                    <Col md={3} className="text-center">
                        <p className="register-link">
                            Already have an account? <Link to="/login">Login</Link>
                        </p>
                    </Col>
                </Row>

            </form>
        </Container>
    );
};

export default Register;
