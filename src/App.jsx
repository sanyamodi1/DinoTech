import React from "react";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import "./App.css";
import ContactUs from "./Pages/ContactUs";
import LetsCode from "./Pages/LetsCode";
import Projects from "./Pages/Projects";
import Welcome from "./Pages/Welcome";
import Navbar from "./Components/Navbar";
const App = () => {
  return (
    <>
    <Navbar/>
      <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/letscode" element={<LetsCode />} />
          <Route path="/contactus" element={<ContactUs />} />
      </Routes>
    </>
  );
};

export default App;
