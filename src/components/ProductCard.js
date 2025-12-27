import React from 'react';
import { Card, Button } from 'react-bootstrap';

const ProductCard = ({ product }) => {
    return (
        <Card className="h-100 shadow-sm">
            <Card.Img
                variant="top"
                src={product.image}
                alt={product.name}
                style={{ height: '180px', objectFit: 'cover' }}
            />

            <Card.Body className="d-flex flex-column">
                <Card.Title>{product.name}</Card.Title>
                <Card.Text className="text-muted">
                    {product.description}
                </Card.Text>

                <div className="mt-auto">
                    <h6 className="fw-bold">{product.price}</h6>
                    <Button variant="dark" size="sm" className="mt-2">
                        View Details
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default ProductCard;
