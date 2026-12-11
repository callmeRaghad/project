
import { useState } from "react";
import { Container, Row, Col, Button, Form, Label } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const registerSchema = yup.object().shape({
  email: yup.string()
    .required("Email is required")
    .email("Enter a valid email"),

  password: yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

const AdminLogin = () => {

  const [error, setError] = useState("");

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = (data) => {

    const adminEmail = "admin@admin.com";
    const adminPassword = "admin123";

    if (
      data.email === adminEmail &&
      data.password === adminPassword
    ) {
      setError("");
      reset();
      navigate("/admin");
    } else {
      setError("Invalid admin email or password");
    }
  };

  return (
    <Container fluid className="admin-login">

      <Form
        className="admin-login-form"
        onSubmit={handleSubmit(onSubmit)}
      >

        <Row className="justify-content-center">
          <Col md={3}>
            <h2 className="login-title">Admin Login</h2>
            <p>Welcome back to Vinyl & Vibes</p>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col md={3}>
            <Label>Email</Label>

            <input
              className="form-control"
              type="email"
              placeholder="Email..."
              {...register("email")}
            />

            <small className="text-danger">
              {errors.email?.message}
            </small>
          </Col>
        </Row>

        <br />

        <Row className="justify-content-center">
          <Col md={3}>
            <Label>Password</Label>

            <input
              className="form-control"
              type="password"
              placeholder="Password..."
              {...register("password")}
            />

            <small className="text-danger">
              {errors.password?.message}
            </small>
          </Col>
        </Row>

        <br />

        <Row className="justify-content-center">
          <Col md={3}>

            {error && (
              <p className="text-danger">{error}</p>
            )}

            <Button type="submit" className="login">
              Login
            </Button>

          </Col>
        </Row>

      </Form>

    </Container>
  );
};

export default AdminLogin;
