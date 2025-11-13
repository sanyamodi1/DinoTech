import React from "react";
import Project1 from "../Components/Project1";
import Projectemp from "../Components/Projectemp";
const Projects = () => {
 
  return (
    <>
      <div>
        <div className="w-full flex justify-center items-center text-[10vh] text-[#CCCCCC]">
          Unlock Your Potential
        </div>
        <div className="ledger-font w-[100%] text-[#CCCCCC] opacity-[80%] flex justify-center items-center text-2xl ">
          <div className="w-[55%] text-center">
            Choose a category and get started with hands-on projects tailored to
            your skill level.
          </div>
        </div>
        <Project1></Project1>
        <div className="w-full flex justify-center items-center text-[10vh] text-[#CCCCCC]">
          Featured Projects
        </div>
        <Projectemp/>
        
      </div>
    </>
  );
};

export default Projects;
