import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Image } from 'react-bootstrap';
import { IoIosSearch } from 'react-icons/io';
import { FaRegBell, FaUserCircle } from 'react-icons/fa';

const MyNav = () => {
  return (
    <Navbar collapseOnSelect expand="md" data-bs-theme='dark' className="bg-body-tertiary">
      <Container className="mx-0" fluid>
        <Navbar.Brand href="#home">
          <Image
            src="src\assets\logo.png"
            alt="logo"
            className="img-fluid"
            width="100"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#features">TV Shows</Nav.Link>
            <Nav.Link href="#pricing">Movies</Nav.Link>
            <Nav.Link href="#pricing">Recently Added</Nav.Link>
            <Nav.Link href="#pricing">My List</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link href="#">
              <IoIosSearch />
            </Nav.Link>
            <Nav.Link href="#">KIDS</Nav.Link>
            <Nav.Link href="#">
              <FaRegBell />
            </Nav.Link>
            <Nav.Link href="#">
              <FaUserCircle />
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MyNav;
