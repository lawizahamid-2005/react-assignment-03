// Navbar - aapka banaya hua Header, bas links ko "#section" bana diya
// kyun ke asal SoftLand ek hi page wali site hai.
// fixed="top" se navbar scroll karte waqt upar chipka rehta hai.
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import NavDropdown from 'react-bootstrap/NavDropdown'

function Header() {
  return (
    <Navbar expand="lg" variant="dark" fixed="top" className="site-header">
      <Container>
        <Navbar.Brand href="#hero" className="logo">
          SoftLand
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link href="#hero">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#features">Features</Nav.Link>
            <Nav.Link href="#pricing">Pricing</Nav.Link>

            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
              <NavDropdown.Item href="#">Dropdown 1</NavDropdown.Item>

              {/* Deep Dropdown - hover karne par side mein menu khulta hai (App.css dekhein) */}
              <div className="dropdown-submenu">
                <NavDropdown.Item as="div" className="d-flex justify-content-between" style={{ cursor: 'pointer' }}>
                  Deep Dropdown <i className="bi bi-chevron-right small"></i>
                </NavDropdown.Item>
                <div className="dropdown-submenu-items">
                  <NavDropdown.Item href="#">Deep Dropdown 1</NavDropdown.Item>
                  <NavDropdown.Item href="#">Deep Dropdown 2</NavDropdown.Item>
                  <NavDropdown.Item href="#">Deep Dropdown 3</NavDropdown.Item>
                  <NavDropdown.Item href="#">Deep Dropdown 4</NavDropdown.Item>
                  <NavDropdown.Item href="#">Deep Dropdown 5</NavDropdown.Item>
                </div>
              </div>

              <NavDropdown.Item href="#">Dropdown 2</NavDropdown.Item>
              <NavDropdown.Item href="#">Dropdown 3</NavDropdown.Item>
              <NavDropdown.Item href="#">Dropdown 4</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
