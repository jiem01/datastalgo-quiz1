// src/components/About.js
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const About = () => {
    return (
        <section id="about" className="py-5">
            <Container>
                <Row className="text-center mb-4">
                    <Col>
                        <h2>Who We Are</h2>
                        <p className="text-muted">
                            Passionate coffee roasters dedicated to quality and sustainability.
                        </p>
                    </Col>
                </Row>

                <Row>
                    <Col md={6}>
                        <p>
                            Aroma Roasters sources high-quality beans from ethical farms around the world.
                            Our roasting process is carefully designed to bring out the unique flavors of every bean.
                        </p>
                    </Col>
                    <Col md={6}>
                        <p>
                            From light roasts to bold dark blends, we believe great coffee brings people together.
                            Every cup tells a story of craftsmanship and care.
                        </p>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default About;
