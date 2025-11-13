import React from "react";
import Egg from "../assets/FrameEgg.svg";
import trees from "../assets/Component 7.svg";
import capa from "../assets/Capa_1.svg";
import capa2 from "../assets/Capa_2.svg";
import capa3 from "../assets/Capa_3.svg";

const LetsCode = () => {
  return (
    <>
      
        <div className="w-full flex justify-center items-center text-[6vh] text-[#CCCCCC]">
          Ready , Set , Build
        </div>
        <div className="ledger-font w-[100%] text-[#CCCCCC] opacity-[80%] flex justify-center items-center text-l ">
          <div className="mt-[1%] text-center">
            Choose a category and get started with hands-on projects tailored to
            your skill level.
          </div>
        </div>
        <div className="absolute w-[100%] mt-[5%] flex h-[50vh] bg-[#4da8f3]">
          <div className="relative bottom-0 bg-transparent">
            <img className="relative bottom-[10%]" src={trees} alt="" />
            <img
              className="relative left-[10%] bottom-[51%] bg-transparent"
              src={Egg}
              alt=""
            />
            <img
              className="relative left-[30%] bottom-[90%] bg-transparent"
              src={capa}
              alt=""
            />
            <img
              className="relative left-[50%] bottom-[134%] bg-transparent"
              src={capa2}
              alt=""
            />
            <img
              className="relative left-[70%] bottom-[257%] bg-transparent"
              src={capa3}
              alt=""
            />
          </div>
        </div>
        <div className="absolute flex bg-transparent gap-[65%] text-lg left-[12%] bottom-[0] text-white">
          <div>Beginner</div>
          <div>Basic</div>
          <div>Intermediate</div>
          <div>Expert</div>
        </div>
      
    </>
  );
};

export default LetsCode;
