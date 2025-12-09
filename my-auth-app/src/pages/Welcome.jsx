import React from "react";  
import Navigation from "../components/Navigation";
import './Welcome.css'


export default function Welcome() {
  return (
    <>
      <Navigation />
      <div className="page-content">
        <h1>Bienvenue !</h1>
      </div>
    </>
  );
}
