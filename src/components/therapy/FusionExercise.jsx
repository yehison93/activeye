/* eslint-disable react/prop-types */
import { useState } from "react";
import { Entity } from "aframe-react";

const FusionExercise = ({ onComplete }) => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [results, setResults] = useState([]);
  const [exerciseComplete, setExerciseComplete] = useState(false);

  const levels = [
    { left: "Círculo", right: "Cuadrado", fused: "Círculo dentro de cuadrado" },
    { left: "Triángulo", right: "Estrella", fused: "Triángulo dentro de estrella" },
    { left: "Corazón", right: "Diamante", fused: "Corazón dentro de diamante" },
  ];

  const handleResponse = (fusedCorrectly) => {
    setResults([...results, { level: currentLevel, fusedCorrectly }]);
    if (currentLevel < levels.length - 1) {
      setCurrentLevel(currentLevel + 1);
    } else {
      setExerciseComplete(true);
      const successCount = results.filter((r) => r.fusedCorrectly).length;
      onComplete?.(successCount);
    }
  };

  if (exerciseComplete) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h3>Ejercicio de Fusión Binocular Completado</h3>
        <p>Niveles completados correctamente: {results.filter((r) => r.fusedCorrectly).length} de {levels.length}</p>
      </div>
    );
  }

  return (
    <>
      <Entity
        primitive="a-text"
        value={levels[currentLevel].left}
        color="red"
        align="center"
        width="20"
        font="kelsonsans"
        position="-2 0 -5"
        stereo="eye: left"
      />
      <Entity
        primitive="a-text"
        value={levels[currentLevel].right}
        color="cyan"
        align="center"
        width="20"
        font="kelsonsans"
        position="2 0 -5"
        stereo="eye: right"
      />
      <div style={{ position: "absolute", top: "20px", left: "50%", transform: "translateX(-50%)", color: "white", textAlign: "center" }}>
        <p>Nivel {currentLevel + 1} de {levels.length}</p>
        <p>¿Puedes ver la imagen fusionada?</p>
      </div>
      <div style={{ position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)", textAlign: "center" }}>
        <div style={{ marginBottom: "10px" }}>
          <button
            onClick={() => handleResponse(true)}
            className="btn btn-success me-2"
          >
            Sí, fusionada
          </button>
          <button
            onClick={() => handleResponse(false)}
            className="btn btn-danger"
          >
            No, doble imagen
          </button>
        </div>
      </div>
    </>
  );
};

export default FusionExercise;
