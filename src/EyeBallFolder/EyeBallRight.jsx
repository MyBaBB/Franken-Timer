import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";

import EyeBallCanvasLoader from "./EyeBallCanvasLoader.jsx";
import EyeballRight from "./EyeballMiddleSource.jsx";

import "./Eyeball.css";

function EyeFunction() {
  const meshRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });

  const vectors = useRef({
    cursor: new THREE.Vector3(),
    pupil: new THREE.Vector3(0, 0, 1),
    direction: new THREE.Vector3(),
  });

  useEffect(() => {
    const updateMousePosition = (clientX, clientY) => {
      mousePos.current.x = (clientX / window.innerWidth) * 2 - 1;
      mousePos.current.y = -(clientY / window.innerHeight) * 2 + 1;
    };

    const handleMouseMove = (event) => {
      updateMousePosition(event.clientX, event.clientY);
    };

    const handleTouchMove = (event) => {
      const touch = event.touches[0];

      if (touch) {
        updateMousePosition(touch.clientX, touch.clientY);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  useFrame(() => {
    if (!meshRef.current) return;

    const { cursor, pupil, direction } = vectors.current;

    cursor.set(
      mousePos.current.x * 0.3,
      -mousePos.current.y * 0.5,
      0
    );

    direction.subVectors(cursor, pupil);

    meshRef.current.lookAt(direction);
  });

  return (
    <mesh ref={meshRef}>
      <EyeballRight />
      <meshStandardMaterial color="blue" />
    </mesh>
  );
}

function Scene() {
  return (
    <div className="canvasWrapper">
      <Canvas>
        <ambientLight intensity={2.5} />
        <pointLight position={[0, 0, 0.1]} />

        <Suspense fallback={<EyeBallCanvasLoader />}>
          <EyeFunction />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default function App() {
  return <Scene />;
}
