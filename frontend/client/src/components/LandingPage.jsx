import React from 'react'
import Addnavbar from './LandingPageNav';
import { TypeAnimation } from "react-type-animation";
import { Button } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';


const LandingPage = () => {
  const navigate = useNavigate();
  const handleGetStarted = () => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/home"); // If logged in
    } else {
      navigate("/login"); // If not logged in
    }
  };
  return (
    <>
    <Addnavbar/>
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center text-white"
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #2C206A, #0B1419)"
      }}
    >
      <h1 className="fw-bold display-3 mb-4">Scribblify ✨</h1>

      <TypeAnimation
        sequence={[
          "Capture your thoughts, big or small.",
          2000,
          "Turn simple notes into smart insights.",
          2000,
          "Scribblify — Write smarter, think better.",
          2000,
        ]}
        wrapper="span"
        speed={50}
        repeat={Infinity}
        className="fs-4"
      />

      <div className="mt-5">
        <Button
          variant="light"
          className="px-4 py-2 fw-semibold rounded-4"
          onClick={handleGetStarted}
        >
          Get Started
        </Button>
      </div>
    </div>

    </>
  )
}

export default LandingPage