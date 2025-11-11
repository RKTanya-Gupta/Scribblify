
import HomeNav from './HomeNav'
import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { motion } from "framer-motion";

const About = () => {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Hi, I’m Tanya Gupta 👋";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(fullText.substring(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);


  const features = [
    {
      title: "📝 Smart CRUD Operations",
      desc: "Scribblify lets you effortlessly Create, Read, Update, and Delete notes with a clean and intuitive interface. Every action is smooth, fast, and visually guided — making note management feel like a breeze.",
    },
    {
      title: "🤖 AI-Powered Enhancement",
      desc: "Each note can be enhanced using AI suggestions that refine your writing, expand your ideas, and make your content shine — like having a creative partner built into your notes.",
    },
    {
      title: "🏷️ Automatic Tagging",
      desc: "Scribblify automatically analyzes your content and assigns meaningful tags, helping you stay organized and find your notes faster through intelligent filtering.",
    },
    {
      title: "📅 Smart Sorting & Organization",
      desc: "Notes are sorted by title, date, or content relevance. AI ensures your most important notes surface when you need them most.",
    },
  ];

  return (
    
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e3a8a, #2563eb)",
        color: "white",
        overflow: "hidden",
      }}
      className="d-flex justify-content-center align-items-center p-5"
    >
      <Container>
        <Row className="align-items-center text-center text-md-start">
          {/* Left side: text content */}
          <Col md={6}>
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="fw-bold mb-3"
              style={{
                fontSize: "3rem",
                textShadow: "0px 0px 20px rgba(255,255,255,0.4)",
                whiteSpace: "pre-wrap",
              }}
            >
              {displayedText}
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                |
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.9 }}
              className="fs-5 text-light mb-4"
            >
              I’m the creator of <strong>Scribblify</strong> — an AI-powered notes app
              that turns your thoughts into smart, organized, and meaningful content.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="fs-6 text-secondary"
            >
              Scribblify isn’t just another notes app — it’s a productivity companion
              that evolves with your creativity. From seamless CRUD operations to AI-driven
              enhancements, I’ve designed every feature to empower both focus and flow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 0.8 }}
              className="mt-4"
            >
              <Button
                variant="light"
                className="fw-semibold shadow-sm"
                href="/home"
              >
                Explore Scribblify 🚀
              </Button>
            </motion.div>
          </Col>

          {/* Right side: animated image */}
          <Col
            md={6}
            className="d-flex justify-content-center align-items-center mt-5 mt-md-0"
          >
            <motion.img
              src="https://cdn.dribbble.com/users/1162077/screenshots/3848914/programmer.gif"
              alt="Creator illustration"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              style={{
                width: "80%",
                maxWidth: "400px",
                borderRadius: "20px",
                boxShadow: "0 0 30px rgba(255,255,255,0.3)",
              }}
            />
          </Col>
        </Row>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-5"
        >
          <h2 className="text-center mb-4 fw-bold">✨ What Makes Scribblify Unique</h2>
          <Row className="justify-content-center">
            {features.map((f, idx) => (
              <Col md={5} lg={5} className="mb-4" key={idx}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: idx * 0.2 }}
                >
                  <Card
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "20px",
                      color: "white",
                      minHeight: "200px",
                    }}
                    className="shadow-lg p-3"
                  >
                    <Card.Body>
                      <Card.Title className="fw-bold fs-5 mb-3">
                        {f.title}
                      </Card.Title>
                      <Card.Text className="text-light fs-6">{f.desc}</Card.Text>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="text-center mt-5"
        >
          <p className="text-light">
            Made with ❤️ by <strong>Tanya Gupta</strong> <br />
            <small className="text-secondary">
              Blending creativity, AI, and code — one project at a time 🌸
            </small>
          </p>
        </motion.div>
      </Container>
    </div>
  );
};

export default About;
