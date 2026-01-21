import React from 'react';
// Importing specific Bootstrap components for the grid and cards
import { Container, Row, Col, Card, Navbar } from 'react-bootstrap';

function App() {
  // Requirement 3: Data array to display multiple cards dynamically
  const myProjects = [
    { id: 1, title: "Web Design", text: "Creating responsive layouts with Bootstrap." },
    { id: 2, title: "React Development", text: "Building dynamic Single Page Applications." },
    { id: 3, title: "State Management", text: "Handling data flow using React hooks." },
    { id: 4, title: "UI Components", text: "Using pre-built reusable component libraries." }
  ];

  return (
    <div className="bg-light min-vh-100">
      {/* Navbar for SPA structure */}
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container fluid>
          <Navbar.Brand>Experiment 2: Card-Based Layout</Navbar.Brand>
        </Container>
      </Navbar>

      {/* Requirement 2: Using the Bootstrap Grid System (Row/Col) */}
      <Container fluid className="px-4">
        <Row className="g-4">
          {/* Requirement 3: Mapping through data to render cards dynamically */}
          {myProjects.map((project) => (
            <Col key={project.id} xs={12} sm={6} md={4} lg={3}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Body className="p-4">
                  <Card.Title className="fw-bold text-primary">{project.title}</Card.Title>
                  <Card.Text className="text-muted">{project.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default App;