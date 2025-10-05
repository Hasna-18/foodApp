import React from "react";
import { Link } from "react-scroll";
import "./Hero.css";

function Hero() {
  return (
    <div
      className="hero"
      style={{
        backgroundImage: 'url("/img/cake.jpg")',
      }}
    >
      <div className="overlay"></div>
      <div className="hero-content">
        <h1>Welcome to the Desert of Dreams</h1>
        <p>Indulge in sweetness that melts in your mouth.</p>
        <Link to="menu" smooth={true} duration={500}>
          <button>Explore Menu</button>
        </Link>
      </div>
    </div>
  );
}

export default Hero;