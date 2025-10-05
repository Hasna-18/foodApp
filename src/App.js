import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Hero />
      <About />
      <Menu />
      <Footer />
    </div>
  );
}

export default App;
