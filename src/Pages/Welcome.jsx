import React, { useEffect } from "react";
import Welcomevid from "../assets/videos/Sequence 01_7.mp4";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import LocomotiveScroll from "locomotive-scroll";
import Welcome1 from "../Components/Welcome1";

const Welcome = () => {
  useEffect(() => {
    const scrollElement = document.querySelector(".video");
    const scroll = new LocomotiveScroll({
      el: scrollElement,
      smooth: true,
      direction: "horizontal", // Set direction to horizontal
    });
    const tl = gsap.timeline();
    tl.fromTo(
      ".text1",
      { x: 30, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.3 },
      0
    )
      .fromTo(
        ".text2",
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.5 },
        0
      )
      .fromTo(
        ".text3",
        { x: 70, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.7 },
        0
      )
      .fromTo(
        ".text4",
        { x: 90, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 0.9 },
        0
      )
      .fromTo(
        ".welcomepara",
        { x: 20, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power2.out", delay: 1.1 },
        0
      );
    tl.fromTo(
      ".video",
      {
        opacity: 1,
        right: "-60%",
      },
      {
        delay: 5,
        right: "0%",
        duration: 2,
      },
      1
    )
      .fromTo(
        ".textcontain",
        {
          opacity: 1,
        },
        { opacity: 0 }
      )
    tl.fromTo(".firsttext", { opacity: 0 }, { opacity: 1 });

    tl.fromTo(
      ".bluediv",
      {
        opacity: 1,
        right: "-120%",
      },
      {
        right: "0%",
        duration: 4,
        delay: 8,
      }
    ).to(".please", { borderRadius: "0 0 0 0", duration: 1.7 , backgroundColor: "#1f1e1e" });
  }, []);

  return (
    <>
      <div>
        <div className="h-full w-screen flex justify-between">
          <div className="textcontain border-spacing-1 text-[#CCCCCC]">
            <div className="leading-none text1 mt-4 w-[45vw] ml-12 text-[65px] bg-transparent text-[#CCCCCC]">
              Build The Web Of
            </div>
            <div className="leading-none text2 w-[40vw] ml-12 text-[65px] text-stroke tracking-widest">
              Tomorrow
            </div>
            <div className="leading-tight text3 w-[45vw] ml-12 text-[65px] text-[#CCCCCC]">
              One Project At A
            </div>
            <div className="leading-none text4 w-[45vw] ml-12 text-[65px] text-[#CCCCCC]">
              Time.
            </div>
          </div>
          <div className=" absolute top-0 h-[100vh] w-[100vw] bg-transparent overflow-x-hidden">
            <div
              className=" video absolute top-0 right-[-60%] h-[100vh] w-[100vw] dir-ltr overflow-hidden z-10 "
              style={{ borderRadius: "100% 100% 100% 100% / 160% 0% 0% 160%" }}
            >
              <video
                className="guyvideo object-cover h-[100%] w-[100%] z-10"
                style={{
                  borderRadius: "100% 100% 100% 100% / 160% 0% 0% 160%",
                }}
                src={Welcomevid}
                autoPlay
                loop
                muted
                preload="auto"
              ></video>
            </div>
            <div
              className="bluediv please absolute top-0 right-[-120%] h-[100vh] w-[100vw] dir-ltr overflow-hidden z-30 "
              style={{ borderRadius: "100% 100% 100% 100% / 160% 0% 0% 160%" }}
            >
              <Welcome1 />
            </div>
          </div>
          <div className="welcomepara absolute bottom-16 right-[43%] text-[15px] w-[25%] ">
            <div className="ledger-font  textcontain text-[#CCCCCC] text-center">
              "Don’t let your coding skills go extinct! At DinoTech, we’ll help
              you build a future where you’re leading the charge like a T-Rex in
              the tech world."
            </div>
            <Link to="/projects">
              <button className="ledger-font textcontain m-2 p-1 rounded-xl text-[#CCCCCC] border-slate-50 border-[1px]">
                START YOUR FIRST PROJECT NOW!
              </button>
            </Link>
          </div>
          <div className="firsttext ledger-font text-[14px] opacity-0 bg-transparent font-extrabold left-[20%] absolute z-20 w-96">
            At DinoTech, coding meets creativity. Whether you’re unwinding on
            the sofa or surrounded by mountain views, you can dive into hands-on
            MERN projects that take your skills to new heights. Code from
            anywhere, build for everywhere.
          </div>
        </div>
        <Link to="/projects">
          <button className="firsttext ledger-font opacity-0 z-20 absolute bottom-[10%] right-[10%]  m-2 p-1 rounded-xl text-[#CCCCCC] border-slate-50 border-[1px]">
            START YOUR FIRST PROJECT NOW!
          </button>
        </Link>
      </div>
    </>
  );
};

export default Welcome;
