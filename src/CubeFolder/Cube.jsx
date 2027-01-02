// eslint-disable-next-line no-unused-vars
import React from "react";

import WolfWhistle from "../assets/SoundEffects/wolf-whistle.wav";
import One from "../assets/Images/Frank-n-farmerl-300.webp";
import Two from "/Frank-n-Des-300k.webp";
import Three from "../assets/Images/Frank-n-PineCone-300.webp";
import Four from "../assets/Images/Frank-n-Shell-300.webp";
import Top from "../assets/Images/2.71...Numbr300.webp";

import "./Cube.css";
function WolfWhistleFunction() {
  const Wolf = new Audio(WolfWhistle);
  Wolf.play();
}

const Cube = () => {
  return (
    <div>
      <div className="container   ">
        <br />

        <div className="m-0  px-4 py-3  sm:px-8  ">
          <a
            className="cubeLink "
            href="https://fastcat.mybabb.com"
            target="_blank"
            rel="noopener noreferrer"
            onClick={WolfWhistleFunction}
            title="Click to go to Mybabb.com"
            aria-label="Click to go to Mybabb.com"
          >
            <div className="outerCubeDiv ">


              <div className="cube">

                <div className="top">

                  <img
                    className="Top rotate-180"
                    src={Top}
                    alt="Top"
                    height={300}
                    width={300}
                    aria-label="Top of Cube "
                  />
                </div>
                <div className="boxSides">
                  <span
                    className="Side1 border-b-2 border-[#2dd760]"
                    style={{ "--i": 1 }}
                  >
                    <img
                      src={One}
                      alt="side1"
                      height={300}
                      width={300}
                      aria-label="Side 1 of the Cube is a Frankensteins Monster image"
                    />
                  </span>

                  <span
                    className="Side2 border-b-2 border-[#2dd760]"
                    style={{ "--i": 2 }}
                  >
                    <img
                        className="Side 2"
                        src={Two}
                        alt="side 2"
                        height={300}
                        width={300}
                        loading="eager"
                        fetchPriority="high"
                        aria-label="Side 2 of the Cube is a Frankensteins Monster image"
                      />
                  </span>

                  <span
                    className="Side3 border-b-2 border-[#2dd760]"
                    style={{ "--i": 3 }}
                  >
                    <img
                      className="Side 3"
                      src={Three}
                      alt="side 3"
                      height={300}
                      width={300}
                      aria-label="Side 3 of the Cube is a Frankensteins Monster image"
                    />
                  </span>

                  {/* <span
                    className="Side3 border-b-2 border-[#2dd760]"
                    style={{ "--i": 3 }}
                  >
                    <img
                      src={Three}
                      alt="side3"
                      height={300}
                      width={300}
                      aria-label="Side 3 of the Cube is a Frankensteins Monster image"
                    />
                  </span> */}

                  <span
                    className="Side4 border-b-2 border-[#2dd760]"
                    style={{ "--i": 4 }}
                  >
                    <img
                      src={Four}
                      alt="side4"
                      height={300}
                      width={300}
                      aria-label="Side 4 of the Cube is a Frankensteins Monster image"
                    />
                  </span>

                 
                </div>
              </div>
            </div>
          </a>

          <p className="fixed bottom-0 right-5 z-50 whitespace-nowrap text-[#abdbee]">
            <span className="text-[8px] text-[#abdbee]  sm:text-[10px] lg:text-sm">
              &lt;&lt;&lt;&copy;
              <span className="text-orange-400">Brett&apos;s</span>{" "}
              <em>8-2023</em>&gt;&gt;&gt;
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cube;
