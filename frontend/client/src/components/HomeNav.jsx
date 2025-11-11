import React from 'react'
import {Container, Nav, Navbar} from 'react-bootstrap';
import { useNavigate, Link } from "react-router-dom";

const HomeNav = () => {

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/"); 
  };

  return (
    <>
     <Navbar expand="lg" style={{backgroundColor : "#0B1419"}}>
      <Container fluid >
        <Navbar.Brand href="#home" className='text-white fw-bold fs-1 ' >Scribblify</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className='bg-light px-2 py-1  border-0 shadow-0' />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto ">

            <Nav.Link as={Link} to="/home" className="text-white fw-semibold fs-6">
                Home
              </Nav.Link>

              <Nav.Link as={Link} to="/about" className="text-white fw-semibold fs-6">
                About
              </Nav.Link>

              <Nav.Link onClick={handleLogout} className="text-white fw-semibold fs-6">
                Logout
              </Nav.Link>

  
          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
    </>
  )
}

export default HomeNav;