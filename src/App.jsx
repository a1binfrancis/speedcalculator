import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";

function SpeedCalculator() {
  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");
  const [speed, setSpeed] = useState("");

  const calculateSpeed = () => {
    if (distance && time) {
      setSpeed(distance / time);
    } else {
      setSpeed("Enter both Distance and Time");
    }
  };

  return (
    <Container style={{ maxWidth: "400px", marginTop: "50px" }}>
      <h2 className="text-center mb-4">Speed Calculator</h2>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Distance</Form.Label>
          <Form.Control
            type="number"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            placeholder="Enter distance"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Time</Form.Label>
          <Form.Control
            type="number"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            placeholder="Enter time in hour"
          />
        </Form.Group>

        <Button variant="primary" onClick={calculateSpeed} className="w-100">
          Calculate Speed
        </Button>
      </Form>

      {speed && <p className="text-center mt-3">Speed: {speed}</p>}
    </Container>
  );
}

export default SpeedCalculator;