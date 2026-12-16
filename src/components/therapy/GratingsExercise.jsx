/* eslint-disable react/prop-types */
import { useState } from "react";
import { Entity } from "aframe-react";

const GratingsExercise = ({ onComplete }) => {
  const [currentFrequency, setCurrentFrequency] = useState(0);
  const [results, setResults] = useState([]);
  const [exerciseComplete, setExerciseComplete] = useState(false);

  const frequencies = [
    { value: 1, label: "1 ciclo/grado (muy grueso)" },
    { value: 2, label: "2 ciclos/grado" },
    { value: 4, label: "4 ciclos/grado" },
    { value: 8, label: "8 ciclos/grado" },
    { value: 16, label: "16 ciclos/grado (muy fino)" },
  ];

  const handleResponse = (visible) => {
    setResults([...results, { frequency: currentFrequency, visible }]);
    if (currentFrequency < frequencies.length - 1) {
      setCurrentFrequency(currentFrequency + 1);
    } else {
      setExerciseComplete(true);
      const lastVisible = results.filter((r) => r.visible).pop();
      onComplete?.(lastVisible?.frequency || 1);
    }
  };

  if (exerciseComplete) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h3>Ejercicio de Gratings Completado</h3>
        <p>Frecuencia espacial máxima detectada: {results.filter((r) => r.visible).pop()?.frequency || 1} ciclo/grado</p>
      </div>
    );
  }

  return (
    <>
      <Entity
        primitive="a-plane"
        width="20"
        height="20"
        position="0 0 -5"
        material={`
          color: white;
          shader: flat;
          repeat: ${frequencies[currentFrequency].value} ${frequencies[currentFrequency].value};
        `}
      />
      <div style={{ position: "absolute", top: "20px", left: "50%", transform: "translateX(-50%)", color: "white", textAlign: "center" }}>
        <p>Frecuencia: {frequencies[currentFrequency].label}</p>
        <p>¿Puedes ver las líneas claramente?</p>
      </div>
      <div style={{ position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)", textAlign: "center" }}>
        <div style={{ marginBottom: "10px" }}>
          <button
            onClick={() => handleResponse(true)}
            className="btn btn-success me-2"
          >
            Sí, visible
          </button>
          <button
            onClick={() => handleResponse(false)}
            className="btn btn-danger"
          >
            No, borroso
          </button>
        </div>
      </div>
    </>
  );
};

export default GratingsExercise;
