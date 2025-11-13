import React, { useEffect } from "react";
import Welcomecard from "./Welcomecard";
import facebook from "../assets/facebook.svg";
import whatsapp from "../assets/whatsapp.svg";
import linkedin from "../assets/linkdin.svg";
import insta from "../assets/insta.svg";
import amazon from "../assets/amazonsvg.svg";
import ebay from "../assets/ebay.svg";
import nike from "../assets/nike.svg";
import zomato from "../assets/zomato.svg";
import Frame from "../assets/Frame.svg";
import awards from "../assets/awards.svg";
import adobe from "../assets/adobe.svg";
import dribble from "../assets/dribble.svg";
import udemy from "../assets/udemy.svg";
import ed from "../assets/ed.svg";
import coursera from "../assets/coursera.svg";
import gfg from "../assets/gfg.svg";
import gsap from "gsap";
import { Link } from "react-router-dom";
const Welcome1 = () => {
  useEffect(()=>{
    gsap.to(".linkbox" , {
      right:"20%",
      delay:25,
      duration:3,
    })
  })
  const cardsData = [
    {
      title: "Social Media Websites",
      icons: [facebook, whatsapp, linkedin, insta],
    },
    {
      title: "E-commerce Websites",
      icons: [amazon, ebay, zomato, nike],
    },
    {
      title: "Portfolio Websites",
      icons: [Frame, awards, adobe, dribble],
    },
    {
      title: "Educational Websites",
      icons: [coursera, ed, udemy, gfg],
    },
  ];
  return (
    <>
      <div className="absolute h-[100vh] top-0  bg-[#5c85a7]">
        <div className="bg-transparent mt-[5%] w-[100%] flex flex-col justify-center text-[#FFFFFF] items-center text-[34px] ">
          <div className="bg-transparent w-[60%]">From Tweets to Streams,</div>
          <div className="bg-transparent w-[60%]">
            Websites you can build with DinoTech -
          </div>
        </div>
        <div className="linkbox bg-transparent relative ml-[12%] mt-4">
          <div className="flex flex-nowrap bg-transparent">
            {cardsData.map((card, index) => (
              <Welcomecard key={index} title={card.title} icons={card.icons} />
            ))}
          <Link to="/projects" className="bg-transparent">
            <button className="bg-transparent">
          <div className="bg-transparent text-3xl font-bold gap-2 card-container p-6 flex flex-col justify-center items-center h-[57vh] w-[22vw] border-[#D9D9D9] border-collapse border-2 text-white">
            <div className="bg-transparent">
            VIEW
            </div>
            <div className="bg-transparent">
            ALL
            </div>
            <div className="underline bg-transparent">
              WEBSITES
            </div>
          </div>
          </button>
          </Link>
          </div>
        </div>
      </div>
    </>
  );
};
export default Welcome1;
