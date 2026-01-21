import React from 'react';
// Step 1: Import Navbar and required sub-components
import { Navbar, Nav, Container, NavDropdown, Button } from 'react-bootstrap';

function App() {
  return (
    // 'min-vh-100' and 'w-100' ensure the background covers the full screen
    <div className="bg-light min-vh-100 w-100">
      
      {/* Step 1 & 3: Responsive Navbar 
        'fluid' makes the black bar touch both edges of your screen.
      */}
      <Navbar collapseOnSelect expand="lg" bg="dark" variant="dark" sticky="top">
        <Container fluid className="px-lg-5">
          <Navbar.Brand href="#" className="fw-bold">Lab Experiment 3</Navbar.Brand>
          
          {/* Step 3: Hamburger menu toggle for mobile responsiveness */}
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          
          <Navbar.Collapse id="responsive-navbar-nav">
            {/* Step 2: Add specific navigation links */}
            <Nav className="me-auto">
              <Nav.Link href="#features">Features</Nav.Link>
              <Nav.Link href="#pricing">Pricing</Nav.Link>
              <NavDropdown title="Services" id="collasible-nav-dropdown">
                <NavDropdown.Item href="#design">Web Design</NavDropdown.Item>
                <NavDropdown.Item href="#dev">Development</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#consulting">Consulting</NavDropdown.Item>
              </NavDropdown>
            </Nav>
            <Nav>
              <Button variant="outline-info" className="px-4">Contact Us</Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content Area */}
      <Container fluid className="mt-5 px-lg-5">
        <div className="bg-white p-5 rounded shadow-sm text-center border">
          <h1 className="display-4 fw-bold text-dark">Responsive Navbar UI</h1>
          <p className="lead text-muted mt-3">
            Successfully implemented a full-width header using the React-Bootstrap 
            component library.
          </p>
          <hr className="my-4" />
          <p>
            Shrink your browser window to see the menu collapse into a 
            <strong> hamburger icon</strong> as required for responsiveness.
          </p>
        </div>
      </Container>
    </div>
  );
}

export default App;