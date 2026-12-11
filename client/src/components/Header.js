
import { Navbar, Nav, NavItem } from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import logo from "../images/logo.png";
import { logout } from "../Feature/UserSlice";
import { clearCart } from "../Feature/ProductSlice";

const Header = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        dispatch(clearCart());
        navigate("/login");
    };

    return (
        <Navbar className="header">
            <Nav>

                <NavItem>
                    <img src={logo} className="logo" alt="Logo" />
                </NavItem>

                <NavItem className="nav-item">
                    <Link className="nav-link" to="/">Home</Link>
                </NavItem>

                <NavItem className="nav-item">
                    <Link className="nav-link" to="/cart">Shopping Cart</Link>
                </NavItem>

                <NavItem className="nav-item">
                    <Link className="nav-link" to="/product">Products</Link>
                </NavItem>

                <NavItem className="search-container">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="search"
                    />
                </NavItem>

                <NavItem className="auth-links">
                    <Link className="nav-link" to="/login">Login</Link>
                </NavItem>

                <NavItem className="auth-links">
                    <Link
                        className="nav-link"
                        to="/login"
                        onClick={handleLogout}
                    >
                        Logout
                    </Link>
                </NavItem>

            </Nav>
        </Navbar>
    );
};

export default Header;
