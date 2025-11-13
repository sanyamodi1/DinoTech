import React from "react";
import { useEffect } from "react";
import Projectcard from "./Projectcard";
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

const Project1 = () => {
  useEffect(() => {
    // Animate the horizontal scrolling
    gsap.to(".linkbox", {
      x: "-100%", // Move to the left fully
      duration: 15, // Duration for the complete scroll
      ease: "linear.inOut",  
      repeat: -1, // Infinite loop
    });
  }, []);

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
    // You can repeat or add more items as needed
  ];

  return (
    <>
      <div className="linkbox flex bg-transparent relative mt-5">
        <div className="flex bg-transparent">
          {cardsData.map((card, index) => (
            <Projectcard key={index} title={card.title} icons={card.icons} />
          ))}
          {cardsData.map((card, index) => (
            <Projectcard key={`duplicate-${index}`} title={card.title} icons={card.icons} />
          ))}
          {cardsData.map((card, index) => (
            <Projectcard key={`duplicate-${index}`} title={card.title} icons={card.icons} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Project1;
