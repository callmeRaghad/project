import { Container, Row, Col } from "reactstrap"
import Products from "./Products"
import banner from '../images/banner.png';

export const Home = () => {
    return(
        <Container fluid>
            <Row>
                <Col md={12}>
                <img src={banner} className="banner"/>
                </Col>
            </Row>
            <Row>
                <Col md={12}>
                <Products />
                </Col>
            </Row>
        </Container>
    )
}