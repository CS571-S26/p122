import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Routes, Route, Link } from "react-router-dom";
import { Container, Row, Col, Navbar, Nav, Card, Button, ListGroup, Form } from "react-bootstrap";
function MainNavbar() {
  return (
    <Navbar expand="lg" className="main-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-text">tread carefully within this ancient intergalactic text</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" className="green-toggle" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className="nav-link-text">Home</Nav.Link>
            <Nav.Link as={Link} to="/stories" className="nav-link-text">Stories</Nav.Link>
            <Nav.Link as={Link} to="/about" className="nav-link-text">About</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
/*
          <ListGroup.Item className="checklist-item">1. Velorum-9</ListGroup.Item>
          <ListGroup.Item className="checklist-item">2. Nox Ardentis</ListGroup.Item>
          <ListGroup.Item className="checklist-item">3. Khepri Minor</ListGroup.Item>
          <ListGroup.Item className="checklist-item">4. Thalos Prime</ListGroup.Item>
          <ListGroup.Item className="checklist-item">5. Ilyra-Delta</ListGroup.Item>
          <ListGroup.Item className="checklist-item">6. Obsidian Reach</ListGroup.Item>
                    <ListGroup.Item className="checklist-item">1. 
          <ListGroup.Item className="checklist-item">2. 
          <ListGroup.Item className="checklist-item">3. 
          <ListGroup.Item className="checklist-item">4. 
          <ListGroup.Item className="checklist-item">5. 
          <ListGroup.Item className="checklist-item">6. 
*/
function SectionHeading({ text }) {
  return <h2 className="panel-title">{text}</h2>;
}
const storyMeta = {
  "101": { author: "Algernon Blackwood", genre: "Horror" },
  "102": { author: "Kate Chopin", genre: "Realism" },
  "103": { author: "Donald Barthelme", genre: "Absurdist" },
  "104": { author: "Arthur Conan Doyle", genre: "Mystery" },
  "105": { author: "Anton Chekhov", genre: "Realism" },
  "106": { author: "Philip K. Dick", genre: "Sci-Fi" }
};
function StoryMetaBadge({ code }) {
  const meta = storyMeta[code];
  if (!meta) return null;
  return (
    <div className="meta-badge-row">
      <span className="meta-badge">{meta.author}</span>
      <span className="meta-badge">{meta.genre}</span>
    </div>
  );
}
function RequirementList() {
  return (
    <Card className="panel-card h-100">
      <Card.Body>
        <SectionHeading text="Eradicated Literature Planets" />
        <ListGroup variant="flush" className="checklist-group">
          <ListGroup.Item className="checklist-item">1. Velorum-9</ListGroup.Item>
          <ListGroup.Item className="checklist-item">2. Nox Ardentis</ListGroup.Item>
          <ListGroup.Item className="checklist-item">3. Khepri Minor</ListGroup.Item>
          <ListGroup.Item className="checklist-item">4. Thalos Prime</ListGroup.Item>
          <ListGroup.Item className="checklist-item">5. Ilyra-Delta</ListGroup.Item>
          <ListGroup.Item className="checklist-item">6. Obsidian Reach</ListGroup.Item>
        </ListGroup>
      </Card.Body>
    </Card>
  );
}
function HomePage() {
  return (
    <Container className="page-wrap">
      <Row className="g-4">
        <Col md={7}>
          <Card className="panel-card h-100">
            <Card.Body>
              <SectionHeading text="Short Story Vending Machine" />
              <Card.Text className="story-white">pick a number and get lost in the text. But don't forget to look up before the machine consumes your reality.</Card.Text>
              <Button as={Link} to="/stories" variant="success" className="home-button">Go To The Machine</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={5}>
          <RequirementList />
        </Col>
      </Row>
    </Container>
  );
}
function VendingSlot({ number, title }) {
  return (
    <div className="slot-button">
      <span className="slot-number">{number}</span>
      <span className="slot-title">{title}</span>
    </div>
  );
}
function StoryViewer({ selectedCode, selectedTitle, selectedFile }) {
  return (
    <Card className="story-view-card h-100">
      <Card.Body>
        <SectionHeading text="Output Window" />
        <StoryMetaBadge code={selectedCode} />
        <Card.Text className="story-white"><strong>Code:</strong> {selectedCode}</Card.Text>
        <Card.Text className="story-white"><strong>Story:</strong> {selectedTitle}</Card.Text>
        <Card.Text className="story-white"><strong>File:</strong> {selectedFile}</Card.Text>
        <Button as="a" href={selectedFile} target="_blank" rel="noopener noreferrer" variant="success">Open Story PDF</Button>
      </Card.Body>
    </Card>
  );
}
function VendingMachine({ items, enteredCode, onCodeChange, onCodeSubmit, invalidCode }) {
  return (
    <Card className="machine-card h-100">
      <Card.Body>
        <SectionHeading text="Vending Machine" />
        <Form onSubmit={onCodeSubmit} className="mb-3">
          <Form.Group>
            <Form.Label className="story-white">Type Story Code</Form.Label>
            <Form.Control value={enteredCode} onChange={onCodeChange} placeholder="Example: 101" className="code-input" />
          </Form.Group>
          <Button type="submit" variant="success" className="mt-2">Load Story</Button>
        </Form>
        {invalidCode ? <p className="story-white">Invalid code. Type one of the listed codes.</p> : null}
        <div className="machine-grid">
          {items.map((item) => (
            <VendingSlot key={item.code} number={item.code} title={item.title} />
          ))}
        </div>
      </Card.Body>
    </Card>
  );
}
/*    { code: "101", title: "A Psychical Invasion", file: "stories/a-psychical-invasion.pdf" },
    { code: "102", title: "The Unexpected", file: "stories/the-unexpected.pdf" },
    { code: "103", title: "The Man Who Could Imitate a Bee", file: "stories/the-man-who-could-imitate-a-bee.pdf" },
    { code: "104", title: "A Scandal in Bohemia", file: "stories/a-scandal-in-bohemia.pdf" },
    { code: "105", title: "The Lady with the Dog", file: "stories/the-lady-with-the-dog.pdf" },
    { code: "106", title: "The Golden Man", file: "stories/the-golden-man.pdf" }

    */
function StoriesPage() {
  const items = [
    { code: "101", title: "A Psychical Invasion", file: "stories/a-psychical-invasion.pdf" },
    { code: "102", title: "The Unexpected", file: "stories/the-unexpected.pdf" },
    { code: "103", title: "The Man Who Could Imitate a Bee", file: "stories/the-man-who-could-imitate-a-bee.pdf" },
    { code: "104", title: "A Scandal in Bohemia", file: "stories/a-scandal-in-bohemia.pdf" },
    { code: "105", title: "The Lady with the Dog", file: "stories/the-lady-with-the-dog.pdf" },
    { code: "106", title: "The Golden Man", file: "stories/the-golden-man.pdf" }
  ];
  const [selectedCode, setSelectedCode] = React.useState("101");
  const [selectedTitle, setSelectedTitle] = React.useState("A Psychical Invasion");
  const [selectedFile, setSelectedFile] = React.useState("stories/a-psychical-invasion.pdf");
  const [enteredCode, setEnteredCode] = React.useState("101");
  const [invalidCode, setInvalidCode] = React.useState(false);
  function handleCodeChange(event) {
    setEnteredCode(event.target.value);
  }
  function handleCodeSubmit(event) {
    event.preventDefault();
    const cleanCode = enteredCode.trim();
    const found = items.find((item) => item.code === cleanCode);
    if (found) {
      setInvalidCode(false);
      setSelectedCode(found.code);
      setSelectedTitle(found.title);
      setSelectedFile(found.file);
    } else {
      setInvalidCode(true);
    }
  }
  return (
    <Container className="page-wrap">
      <Row className="g-4">
        <Col lg={7}>
          <VendingMachine items={items} enteredCode={enteredCode} onCodeChange={handleCodeChange} onCodeSubmit={handleCodeSubmit} invalidCode={invalidCode} />
        </Col>
        <Col lg={5}>
          <StoryViewer selectedCode={selectedCode} selectedTitle={selectedTitle} selectedFile={selectedFile} />
        </Col>
      </Row>
    </Container>
  );
}
function AboutPage() {
  return (
    <Container className="page-wrap">
      <Row className="g-4">
        <Col md={12}>
          <Card className="panel-card h-100">
            <Card.Body>
              <SectionHeading text="About the Machine" />
              <Card.Text className="story-white">this vending machine, found deep within the Himalayan mountain range, has provided humans with knowledge for as long as written history can recall</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
function FooterPanel() {
  return (
    <footer className="footer-panel">
      <Container>
        <p className="footer-text">Short Story Vending Machine</p>
      </Container>
    </footer>
  );
}
function AppShell() {
  return (
    <HashRouter>
      <MainNavbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
      <FooterPanel />
    </HashRouter>
  );
}
const rootElement = document.getElementById("root");
const root = createRoot(rootElement);
root.render(<AppShell />);
