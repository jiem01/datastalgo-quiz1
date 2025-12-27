// src/components/Hero.js
import React from 'react';
import { Container, Button } from 'react-bootstrap';

const Hero = () => {
    return (
        <div className="bg-dark text-light text-center py-5">
            <Container>
                <h1 className="display-4 fw-bold">Aroma Roasters</h1>
                <p className="lead mt-3">
                    Crafting premium coffee experiences, one roast at a time.
                </p>
                <Button variant="outline-light" className="mt-3">
                    Explore Our Coffee
                </Button>
            </Container>
        </div>
    );
};

export default Hero;
