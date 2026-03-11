import { Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { Suspense, useState } from "react";
import ButtonContainer from "./components/ButtonContainer";
import InfoContainer from "./components/InfoContainer";
import Model from "./components/Model";

function Box() {
  return (
    <mesh rotation={[0.4, 0.4, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}

export default function OpenFileScreen() {
  const [animationNames, setAnimationNames] = useState([]);
  const [index, setIndex] = useState(-1);
  const [loop, setLoop] = useState(false);
  const [freezeTpose, setFreezeTpose] = useState(false);
  const [blenderCamera, setBlenderCamera] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showInfo, setShowInfo] = useState(true);
  const [currentFPS, setCurrentFPS] = useState(null);
  const [environmentIntensity, setEnvironmentIntensity] = useState(0.5);

  function onAnimationNamesHandler(names: []) {
    setAnimationNames(names);
    if (names.length > 0) {
      setIndex(0);
    }
  }

  function onToggleInfoHandler() {
    setShowInfo(!showInfo);
  }

  function onBlenderCameraHandler(camera: any) {
    setBlenderCamera(camera);
  }

  function handleOnPrevious() {
    setFreezeTpose(false);
    let currentIndex = index;
    currentIndex = currentIndex === 0 ? 0 : currentIndex - 1;
    setIndex(currentIndex);
  }

  function handleOnNext() {
    setFreezeTpose(false);
    let currentIndex = index;
    currentIndex =
      currentIndex >= animationNames.length
        ? animationNames.length - 1
        : currentIndex + 1;
    setIndex(currentIndex);
  }

  return (
    <div style={{ width: "100%", height: "100vh", position: "relative" }}>
      <Canvas shadows style={{ flex: 1, backgroundColor: "#2d2d2d" }}>
        <Suspense fallback={null}>
          <Model
            freezeTpose={freezeTpose}
            index={index}
            loop={loop}
            onAnimationNames={onAnimationNamesHandler}
            onBlenderCamera={onBlenderCameraHandler}
            setCurrentFPS={setCurrentFPS}
            setIsPlaying={setIsPlaying}
            modelPath="/SapoTake001 3.glb"
          />
        </Suspense>

        <Environment
          preset="apartment"
          background={false}
          environmentIntensity={environmentIntensity}
        />

        {/* <OrbitControls enablePan={false} /> */}
      </Canvas>

      <InfoContainer
        animationNames={animationNames}
        blenderCamera={blenderCamera}
        currentFPS={currentFPS}
        environmentIntensity={environmentIntensity}
        freezeTpose={freezeTpose}
        index={index}
        isPlaying={isPlaying}
        loop={loop}
        showInfo={showInfo}
      />

      <ButtonContainer
        animationNames={animationNames}
        handleOnNext={handleOnNext}
        handleOnPrevious={handleOnPrevious}
        index={index}
        isPlaying={isPlaying}
        loop={loop}
        setFreezeTpose={setFreezeTpose}
        setLoop={setLoop}
        toggleInfo={onToggleInfoHandler}
      />
    </div>
  );
}
