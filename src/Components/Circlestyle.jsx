import React from 'react';
import arrow from "../assets/Arrow 3.svg";

const Circlestyle = ({ marginTop = '50%', marginLeft = '30%' , rotation = '58.5deg' }) => {
  return (
    <div
      className="relative flex items-center justify-center border-white border-2 w-[45vh] h-[45vh] rounded-full"
      style={{ marginTop: marginTop , marginLeft: marginLeft}}
    >
      <div className="arrow bg-transparent">
        <img
          className="bg-transparent"
          style={{ transform: `rotate(${rotation})` }}
          src={arrow}
          alt="arrow"
        />
      </div>
    </div>
  );
}

export default Circlestyle;
