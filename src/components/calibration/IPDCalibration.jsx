/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import { Button, Card, Form, Alert } from "react-bootstrap";

const IPDCalibration = ({ onComplete, ipd }) => {
  const [step, setStep] = useState(1);
  const [measuredIPD, setMeasuredIPD] = useState(ipd || 64);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const cameraRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startMeasurement = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (cameraRef.current) {
        cameraRef.current.srcObject = stream;
      }
      setIsMeasuring(true);
    } catch (err) {
      alert("No se pudo acceder a la cámara para la calibración IPD");
    }
  };

  const stopMeasurement = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsMeasuring(false);
  };

  const completeCalibration = () => {
    stopMeasurement();
    onComplete(measuredIPD);
  };

  const instructions = {
    1: "Mira directamente a la cámara. Ajusta la distancia entre los puntos hasta que coincida con la separación de tus ojos.",
    2: "Confirma la medición. El valor promedio de IPD para adultos está entre 60 y 66 mm.",
  };

  return (
    <Card className="text-light p-4" style={{ maxWidth: "500px", margin: "0 auto" }}>
      <Card.Header className="text-center bg-primary">
        <h3>Calibración IPD</h3>
        <p className="mb-0">Distancia Interpupilar</p>
      </Card.Header>
      <Card.Body>
        {step === 1 && (
          <>
            <Alert variant="info">
              {instructions[1]}
            </Alert>
            <div className="text-center mb-4">
              <video
                ref={cameraRef}
                autoPlay
                playsInline
                style={{ width: "100%", maxWidth: "320px", borderRadius: "8px" }}
              />
            </div>
            <Form.Group className="mb-3">
              <Form.Label>Distancia entre ojos (mm)</Form.Label>
              <Form.Control
                type="number"
                value={measuredIPD}
                onChange={(e) => setMeasuredIPD(parseInt(e.target.value) || 64)}
                min="50"
                max="80"
              />
            </Form.Group>
            <div className="d-grid gap-2">
              <Button variant="outline-light" onClick={startMeasurement}>
                Iniciar medición con cámara
              </Button>
              <Button variant="primary" onClick={() => setStep(2)}>
                Usar valor predeterminado (64 mm)
              </Button>
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <Alert variant="info">
              {instructions[2]}
            </Alert>
            <Form.Group className="mb-3">
              <Form.Label>Confirmar IPD (mm)</Form.Label>
              <Form.Control
                type="number"
                value={measuredIPD}
                onChange={(e) => setMeasuredIPD(parseInt(e.target.value) || 64)}
                min="50"
                max="80"
              />
            </Form.Group>
            <div className="text-muted small">
              Valor actual: <strong>{measuredIPD} mm</strong>
            </div>
            <div className="d-grid gap-2 mt-4">
              <Button variant="outline-light" onClick={() => setStep(1)}>
                Volver
              </Button>
              <Button variant="success" onClick={completeCalibration}>
                Confirmar y continuar
              </Button>
            </div>
          </>
        )}
        {isMeasuring && (
          <div className="text-center mt-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-2">Midiendo distancia interpupilar...</p>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default IPDCalibration;
