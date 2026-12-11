
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "reactstrap";
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import { Home } from "./components/Home";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Register from "./components/Register";
import Products from "./components/Products";
import AdminLogin from "./Admin/AdminLogin";
import AdminPage from "./Admin/AdminPage";
import ManageProdutcs from "./Admin/ManageProducts";
import UpdateProduct from "./Admin/UpdateProduct";
import Cart from "./components/Cart";
import ManageOrder from "./Admin/ManageOrder";

function App() {
  return (
    <Container fluid>
      <Router>
        <Row >
          <Header/>
        </Row>
        <Row>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/product" element={<Products />}/>
          <Route path="/manage" element={<ManageProdutcs />}/>
          <Route path="/orderInfo" element={<ManageOrder />}/>
          <Route path="/login" element={<Login />}/>
          <Route path="/register" element={<Register />}/>
          <Route path="/logout" element={<Home/>}/>
          <Route path="/admin/adminLogin" element={<AdminLogin/>}/>
          <Route path="/admin" element={<AdminPage/>} />
          <Route path="/update/:prod_id" element={<UpdateProduct />} />
          <Route path="/cart" element={<Cart/>} />
        </Routes>
        </Row>

        <Row>
          <Footer/>
        </Row>

      </Router>
    </Container>
  );
}

export default App;
