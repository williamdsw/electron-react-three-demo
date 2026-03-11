import React from "react";
import "./InfoContainer.css";

interface InfoContainerProps {
  animationNames: any;
  index: number;
  isPlaying: boolean;
  loop: boolean;
  freezeTpose: boolean;
  blenderCamera: any;
  showInfo: boolean;
  currentFPS: any;
  environmentIntensity: any;
}

export default function InfoContainer({
  animationNames,
  index,
  isPlaying,
  loop,
  freezeTpose,
  blenderCamera,
  showInfo,
  currentFPS,
  environmentIntensity,
}: InfoContainerProps) {
  let content;
  if (showInfo) {
    content = (
      <div style={infoContainerStyle} className="info-container">
        <p>
          Animações:
          {animationNames.length > 0
            ? animationNames.join(", ")
            : "Nenhuma animação encontrada"}
        </p>
        <p>Animação atual: {index >= 0 ? animationNames[index] : "T-pose"}</p>
        <p>Index atual: {index}</p>
        <p>Está tocando animação: {isPlaying ? "Sim" : "Não"}</p>
        {/* <p>Animação/Ação em Loop: {loop ? "Sim" : "Não"}</p> */}
        {/* <p>T-Pose? {freezeTpose ? "Sim" : "Não"}</p> */}
        <p>Modelagem tem camera? {blenderCamera ? "Sim" : "Não"}</p>
        <p>FPS: {currentFPS}</p>
        <p>Intensidade do ambiente/HDRI: {environmentIntensity}</p>
      </div>
    );
  }

  return content;
}

const infoContainerStyle = {
  position: "absolute",
  top: 10,
  left: 10,
};
