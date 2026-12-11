import React from 'react';
import { Container, Row, Col } from 'reactstrap';

const Footer = () => {
  return (
    <footer className="footer">
      <Container fluid>
        <Row>
          <Col md={12}>
            <h5>Contact Us</h5>
            <p>Email: info@vinylvibes.com</p>
            <p>Phone: 91772003</p>
          </Col>
        </Row>

        <hr />

        <p className="copyright">
          © 2026 Vinyl & Vibes. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;