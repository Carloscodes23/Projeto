import React, { useState } from "react";
import "./styles.css";

const MAX_BOXES = 10;

const getRandomPosition = () => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const boxWidth = 370;
  const boxHeight = 140;
  const left = Math.random() * (vw - boxWidth);
  const top = Math.random() * (vh - boxHeight);
  return { left, top };
};

function App() {
  const [positions, setPositions] = useState([getRandomPosition()]);

  const handleProceed = () => {
    if (positions.length >= MAX_BOXES) {
      // Apenas move todas as caixas se já atingiu o limite
      setPositions(positions.map(() => getRandomPosition()));
      return;
    }
    // Duplica as caixas, até o limite
    const newPositions = [
      ...positions,
      ...positions.map(() => getRandomPosition())
    ].slice(0, MAX_BOXES);
    setPositions(newPositions);
  };

  return (
    <div>
      {positions.map((position, idx) => (
        <div
          key={idx}
          className="error-box"
          style={{
            position: "absolute",
            left: position.left,
            top: position.top,
            width: 370,
            background: "#ece9d8",
            border: "2px solid #000080",
            borderRadius: 6,
            boxShadow: "4px 4px 16px #0003",
            fontFamily: "Tahoma, Arial, sans-serif",
            overflow: "hidden",
            zIndex: 10 + idx
          }}
        >
          {/* Barra de título */}
          <div
            style={{
              background: "linear-gradient(90deg, #000080 80%, #3a6ea5 100%)",
              color: "#fff",
              padding: "5px 10px 5px 10px",
              fontWeight: "bold",
              fontSize: 15,
              display: "flex",
              alignItems: "center",
              borderBottom: "1px solid #222",
              justifyContent: "space-between"
            }}
          >
            <span style={{ display: "flex", alignItems: "center" }}>
              <img
                src="https://img.huffingtonpost.es/uploads/2023/01/13/63c09f8f5dd81.gif"
                alt="Gato erro"
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 3,
                  marginRight: 8,
                  objectFit: "cover",
                  border: "1px solid #fff"
                }}
              />
              Remove Failed
            </span>
            <span
              style={{
                fontWeight: "normal",
                fontSize: 18,
                marginLeft: 12,
                cursor: "pointer",
                lineHeight: 1
              }}
              onClick={handleProceed}
              title="Fechar"
            >
              <span style={{
                display: "inline-block",
                width: 18,
                height: 18,
                background: "#fff",
                color: "#000",
                border: "1px solid #888",
                borderRadius: 2,
                textAlign: "center",
                lineHeight: "16px",
                fontSize: 14,
                fontFamily: "Tahoma, Arial, sans-serif"
              }}>×</span>
            </span>
          </div>
          {/* Conteúdo da mensagem */}
          <div style={{ display: "flex", alignItems: "flex-start", padding: "18px 18px 10px 18px" }}>
            <img
              src="https://img.huffingtonpost.es/uploads/2023/01/13/63c09f8f5dd81.gif"
              alt="Gato erro"
              style={{
                width: 38,
                height: 38,
                borderRadius: 4,
                marginRight: 16,
                objectFit: "cover",
                border: "1px solid #000080",
                marginTop: 2
              }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ color: "#222", fontSize: 15, marginBottom: 18, marginTop: 2 }}>
                Não foi possível remover <b>meu amor</b>.<br />
                O arquivo pode estar em uso.<br />
                <span style={{ color: "#000080" }}>Feche todos os aplicativos que possam estar usando o arquivo e tente novamente.</span>
              </div>
              <div style={{ textAlign: "right" }}>
                <button
                  className="proceed-btn"
                  onClick={handleProceed}
                  style={{
                    background: "linear-gradient(180deg, #eaf1fb 60%, #b8d1f3 100%)",
                    color: "#000",
                    border: "1.5px solid #3a6ea5",
                    borderRadius: 2,
                    padding: "2px 32px",
                    fontSize: 15,
                    fontWeight: "bold",
                    cursor: "pointer",
                    boxShadow: "1px 1px 2px #0001",
                    marginRight: 0,
                    marginTop: 2
                  }}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;