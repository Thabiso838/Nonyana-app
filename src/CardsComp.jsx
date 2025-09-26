import React from "react";
import { Col, Card } from "react-bootstrap";

function CardsComp({ title, text, image }) {
  return (
    <Col md={4} className="mb-4">
      <Card>
        <Card.Img variant="top" src={image} alt={title} />
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Text>{text}</Card.Text>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default CardsComp;