// src/components/Products.js
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';
import coffeeProducts from '../data/coffeeProducts';

const Products = () => {
    return (
        <section id="products" className="py-5 bg-light">
            <Container>
                <Row className="text-center mb-4">
                    <Col>
                        <h2>Our Coffee</h2>
                        <p className="text-muted">
                            Explore our carefully crafted coffee selections.
                        </p>
                    </Col>
                </Row>
                
                <Row>
                    {coffeeProducts.map(product => (
                        <Col key={product.id} md={6} lg={3} className="mb-4">
                            <ProductCard product={product} />
                        </Col>


                        


                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default Products;
