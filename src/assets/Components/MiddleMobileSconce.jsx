import { useEffect, useState } from "react";
import "./WallSconce.css";
import Flame1 from "../Images/12-20-WallSconceGif-stage-1-Mobile.webp";
import Flame2 from "../Images/12-20-WallSconceGif-stage-2-Mobile.webp";
import Flame3 from "../Images/12-20-WallSconceGif-stage-3-Mobile.webp";
import Flame4 from "../Images/12-20-WallSconceGif-stage-4-mobile.webp";
import MiddleLookDoctor from "../SoundEffects/LookDoctor.mp3";


function PlayMiddleLookDoctor() {
  const middleLookDoctor = new Audio(MiddleLookDoctor);
  middleLookDoctor.play();
}



const flameFrames = [Flame1, Flame2, Flame3, Flame4];

const MiddleWallSconce = () => {
  const [currentFrame, setCurrentFrame] = useState(0);

  useEffect(() => {
    const flickerInterval = setInterval(() => {
      setCurrentFrame((prevFrame) => (prevFrame + 1) % flameFrames.length);
    }, 250); // Adjust timing for faster/slower flicker

    return () => clearInterval(flickerInterval);
  }, []);

  return (
    <div
      className="wall-sconce  m-auto   
          h-auto w-fit  hover:cursor-pointer "
    >
      <img
        onClick={PlayMiddleLookDoctor}
        src={flameFrames[currentFrame]}
        alt={`Flame frame ${currentFrame + 1}`}
        loading="lazy"
        className="flame  w-[120px] h-[120px]"
        
         
       
      />
    </div>
  );
};

export default MiddleWallSconce;
