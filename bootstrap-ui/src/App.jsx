import React from 'react';
// Importing ONLY the components requested by the manual
import { Container, Row, Col, Card, Navbar } from 'react-bootstrap';

function App() {
  // Data for dynamic rendering (Requirement 3)
  const modules = [
    { id: 1, title: "Web Design", text: "Creating responsive layouts with Bootstrap." },
    { id: 2, title: "React Development", text: "Building dynamic Single Page Applications." },
    { id: 3, title: "State Management", text: "Handling data flow using React hooks." },
    { id: 4, title: "UI Components", text: "Using pre-built reusable component libraries." }
  ];

  return (
    <div className="bg-light min-vh-100">
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container fluid>
          <Navbar.Brand>Experiment 2: Card-Based Layout</Navbar.Brand>
        </Container>
      </Navbar>

      {/* Grid System (Requirement 2) */}
      <Container fluid className="px-4">
        <Row className="g-4">
          {/* Dynamic Map Function (Requirement 3) */}
          {modules.map((module) => (
            <Col key={module.id} xs={12} sm={6} md={4} lg={3}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <Card.Title className="fw-bold text-primary">{module.title}</Card.Title>
                  <Card.Text className="text-muted">{module.text}</Card.Text>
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