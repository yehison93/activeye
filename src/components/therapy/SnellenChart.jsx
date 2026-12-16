/* eslint-disable react/prop-types */
import { useState } from "react";
import { Entity } from "aframe-react";

const SnellenChart = ({ onTestComplete }) => {
  const [currentLine, setCurrentLine] = useState(0);
  const [results, setResults] = useState([]);
  const [testComplete, setTestComplete] = useState(false);
  const [userResponse, setUserResponse] = useState("");

  const lines = [
    { letter: "E", size: "20/200" },
    { letter: "F", size: "20/100" },
    { letter: "P", size: "20/70" },
    { letter: "T", size: "20/50" },
    { letter: "O", size: "20/40" },
    { letter: "Z", size: "20/30" },
    { letter: "L", size: "20/20" },
    { letter: "C", size: "20/15" },
  ];

  const handleResponse = (isCorrect) => {
    setResults([...results, { line: currentLine, letter: lines[currentLine].letter, correct: isCorrect }]);
    if (currentLine < lines.length - 1) {
      setCurrentLine(currentLine + 1);
      setUserResponse("");
    } else {
      setTestComplete(true);
      const lastCorrectLine = results.filter((r) => r.correct).pop();
      onTestComplete?.(lastCorrectLine?.size || "20/200");
    }
  };

  if (testComplete) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h3>Test de Agudeza Visual Completado</h3>
        <p>Resultado: {results.filter((r) => r.correct).pop()?.size || "20/200"}</p>
      </div>
    );
  }

  return (
    <>
      <Entity
        primitive="a-text"
        value={lines[currentLine].letter}
        color="white"
        align="center"
        width="40"
        font="kelsonsans"
        position="0 0 -5"
        scale="2 2 2"
      />
      <div style={{ position: "absolute", top: "20px", left: "50%", transform: "translateX(-50%)", color: "white", textAlign: "center" }}>
        <p>Línea {currentLine + 1} de {lines.length}</p>
        <p>Tamaño: {lines[currentLine].size}</p>
      </div>
      <div style={{ position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)", textAlign: "center" }}>
        <input
          type="text"
          value={userResponse}
          onChange={(e) => setUserResponse(e.target.value.toUpperCase())}
          maxLength="1"
          autoFocus
          style={{ fontSize: "24px", padding: "10px", textAlign: "center", width: "50px", textTransform: "uppercase" }}
        />
        <div style={{ marginTop: "10px" }}>
          <button
            onClick={() => handleResponse(userResponse === lines[currentLine].letter)}
            className="btn btn-primary"
            disabled={!userResponse}
          >
            Responder
          </button>
        </div>
      </div>
    </>
  );
};

export default SnellenChart;
