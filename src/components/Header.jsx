import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function Header() {
  return (
    <Navbar sticky='top' expand="lg" className="bg-black">
      <Container >
        <Navbar.Brand href="/Home">
            <img src="2ND logo.png" alt="Logo" width={200} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>

          
    
            <Nav.Link href="/aboutus" >About Us</Nav.Link>
           
            <Nav.Link href="/services">Services</Nav.Link>
             <Nav.Link href="/contactus">Contact Us</Nav.Link>
           <button style={{ backgroundColor: 'grey',
             color: 'white', 
             border: 'none',
              padding: '10px 20px',
               borderRadius: '5px',
                cursor: 'pointer' }}
                 >
            <h5>Book Now</h5>            </button>  

            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;