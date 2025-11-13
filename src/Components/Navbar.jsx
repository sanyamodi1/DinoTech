import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo 1.svg";
import myaccount from "../assets/myaccount.svg";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const location = useLocation();

  useEffect(() => {
    const timeline = gsap.timeline();

    // Animate navbar entrance
    timeline.fromTo(
      ".navbar",
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, ease: "power3.out" }
    );
    timeline.fromTo(
      ".group",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, stagger: 0.2, duration: 1, ease: "power3.out" },
      "-=1"
    );
  }, []);

  return (
    <nav className="ledger-font relative bg-transparent navbar flex justify-between items-center mx-10 mt-2 z-50">
      <img className="h-20 w-20 bg-transparent" src={logo} alt="Logo" />
      <ul className="flex bg-transparent gap-6 text-white text-lg">
        <li className="group bg-transparent">
          <Link
            to="/"
            className={`${
              location.pathname === "/" ? "underline underline-offset-4" : ""
            } bg-transparent hover:underline hover:underline-offset-4 transition duration-300`}
          >
            Welcome
          </Link>
        </li>
        <li className="group bg-transparent">
          <Link
            to="/projects"
            className={`${
              location.pathname === "/projects" ? "underline underline-offset-4" : ""
            } bg-transparent hover:underline hover:underline-offset-4 transition duration-300`}
          >
            Projects
          </Link>
        </li>
        <li className="group bg-transparent">
          <Link
            to="/letscode"
            className={`${
              location.pathname === "/letscode" ? "underline underline-offset-4" : ""
            } bg-transparent hover:underline hover:underline-offset-4 transition duration-300`}
          >
            Let's Code
          </Link>
        </li>
        <li className="group bg-transparent">
          <Link
            to="/contactus"
            className={`${
              location.pathname === "/contactus" ? "underline underline-offset-4" : ""
            } bg-transparent hover:underline hover:underline-offset-4 transition duration-300`}
          >
            Contact Us
          </Link>
        </li>
      </ul>
      <div className="flex gap-2 items-center justify-center z-10 bg-transparent">
        <img
          className="h-8 w-8 z-10 bg-transparent"
          src={myaccount}
          alt="My account"
        />
        <div className="text-white z-10 bg-transparent">MY ACCOUNT</div>
      </div>
    </nav>
  );
};

export default Navbar;
