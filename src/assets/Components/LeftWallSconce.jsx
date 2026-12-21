import { useEffect, useState } from "react";
import "./WallSconce.css";
import Flame1 from "../Images/12-20-WallSconceGif-stage-1.webp";
import Flame2 from "../Images/12-20-WallSconceGif-stage-2.webp";
import Flame3 from "../Images/12-20-WallSconceGif-stage-3.webp";
import Flame4 from "../Images/12-20-WallSconceGif-stage-4.webp";
import WolfWhistle from "../SoundEffects/PutCandleBack.mp3";
 
function PlayWolfWhistle() {
  const DrumSolo = new Audio(WolfWhistle);
  DrumSolo.play();
}
const flameFrames = [Flame1, Flame2, Flame3, Flame4];

const LeftWallSconce = () => {
  const [currentFrame, setCurrentFrame] = useState(0);

  useEffect(() => {
    const flickerInterval = setInterval(() => {
      setCurrentFrame((prevFrame) => (prevFrame + 1) % flameFrames.length);
    }, 250); // Adjust timing for faster/slower flicker

    return () => clearInterval(flickerInterval);
  }, []);

  return (
                  //  adj the wall sconce bg lights here
    <div        
      className=" wall-sconce  m-auto   
                  h-auto w-fit z-1  "
    >
             <a
            href="https://Mybabb.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={PlayWolfWhistle}
            className="  topParagraphWrapper   
              font-Kingthings_Petrock z-1"
              aria-label="Link to Brett's Main Vein Page"
          >
      <img
        src={flameFrames[currentFrame]}
        alt={`Flame frame ${currentFrame + 1}`}
        loading="lazy"
        className="flame scale-[200%] z-1 w-[200px] h-[200px]"
        
      />
</a>
    </div>
  );
};

export default LeftWallSconce;
