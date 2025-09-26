import React from "react";
import { Container, Row, Carousel } from "react-bootstrap";
import CardsComp from "./CardsComp";

function App() {
  const cardsData = [
    {
      title: "Card 1",
      text: "This is the first card.",
      image: "https://images.pexels.com/photos/29014369/pexels-photo-29014369.jpeg"
    },
    {
      title: "Card 2",
      text: "This is the second card.",
      image: "https://images.pexels.com/photos/29014369/pexels-photo-29014369.jpeg"
    },
    {
      title: "Card 3",
      text: "This is the third card.",
      image: "https://images.pexels.com/photos/29014369/pexels-photo-29014369.jpeg"
    }
  ];

  const carouselImages = [
    {
      src: "https://images.pexels.com/photos/33646278/pexels-photo-33646278.jpeg",
      caption: "First Slide Label",
      description: "This is the first slide description."
    },
    {
      src: "https://images.pexels.com/photos/33646278/pexels-photo-33646278.jpeg",
      caption: "Second Slide Label",
      description: "This is the second slide description."
    },
    {
      src: "https://images.pexels.com/photos/33646278/pexels-photo-33646278.jpeg",
      caption: "Third Slide Label",
      description: "This is the third slide description."
    }
  ];

  return (
    <Container className="mt-4">
      {/* Slide/Carousel */}
      <Carousel className="mb-4">
        {carouselImages.map((slide, index) => (
          <Carousel.Item key={index}>
            <img
              className="d-block w-100"
              src={slide.src}
              alt={`Slide ${index + 1}`}
            />
            <Carousel.Caption>
              <h3>{slide.caption}</h3>
              <p>{slide.description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>

      {/* Cards Section */}
      <Row>
        {cardsData.map((card, index) => (
          <CardsComp
            key={index}
            title={card.title}
            text={card.text}
            image={card.image}
          />
        ))}
      </Row>
    </Container>
  );
}

export default App;
