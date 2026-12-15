import React from 'react';
import { Container } from 'reactstrap';
import logo from '../images/logo.png';

const About = () => {
    return (
        <Container className="about">
            <h2>About Vinyl & Vibes</h2>

            <img src={logo} alt="Vinyl & Vibes Logo" />

            <p>
                Vinyl & Vibes is a music store dedicated to bringing music
                lovers closer to their favorite soundtracks and vinyl records.
            </p>

            <p>
                Discover your favorite albums, explore different genres,
                and enjoy the timeless experience of vinyl.
            </p>

            <h4>Feel the music. Love the vinyl.</h4>
        </Container>
    );
};

export default About;