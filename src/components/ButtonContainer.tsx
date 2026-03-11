import React from "react";
import "./ButtonContainer.css";

interface ButtonContainerProps {
  loop: boolean;
  isPlaying: boolean;
  index: number;
  animationNames: any;
  handleOnNext: () => void;
  handleOnPrevious: () => void;
  toggleInfo: () => void;
  setLoop: (value: boolean) => void;
  setFreezeTpose: (value: boolean) => void;
}

export default function ButtonContainer({
  animationNames,
  handleOnNext,
  handleOnPrevious,
  index,
  isPlaying,
  loop,
  setFreezeTpose,
  setLoop,
  toggleInfo,
}: ButtonContainerProps) {
  return (
    <>
      <div style={buttonContainerStyle} className="button-container">
        {/* <button onClick={() => setFreezeTpose(true)}>Congelar T-pose</button> */}
        <button onClick={toggleInfo}>Toggle Info</button>
        <button disabled={isPlaying || index <= 0} onClick={handleOnPrevious}>
          Animação Anterior
        </button>
        <button
          disabled={isPlaying || index == animationNames.length - 1}
          onClick={handleOnNext}
        >
          Animação Anterior
        </button>
        {/* <label htmlFor="loopCheckbox">
          <input
            id="loopCheckbox"
            type="checkbox"
            checked={loop}
            onChange={(e) => setLoop(e.target.checked)}
          />
          Loop
        </label> */}
      </div>
    </>
  );
}

const buttonContainerStyle = {
  position: "absolute",
  bottom: 10,
  left: 10,
};
