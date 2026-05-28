import React, { useState } from "react";
import bgImage from "../../home1.jpg"; // <-- replace with your image path

function Home() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div
      id="home"
      className="relative h-screen w-full text-white flex flex-col justify-between overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Blurred background */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-lg"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>

      {/* Clear circle following cursor */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${bgImage})`,
          maskImage: `radial-gradient(circle 150px at ${pos.x}px ${pos.y}px, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)`,
          WebkitMaskImage: `radial-gradient(circle 150px at ${pos.x}px ${pos.y}px, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)`,
        }}
      ></div>

      Centered text
      <div className="relative z-10 flex-grow flex items-center justify-center">
        <h1 className="text-5xl text-emerald-100 md:text-6xl font-serif font-extralight px-6 py-4 rounded-2xl">
          Hi, I'm Shourya Verma
        </h1>
      </div>

      {/* Transparent footer */}
      <footer className="relative z-10 bg-black/40 backdrop-blur-sm py-4 px-8 flex justify-between items-center">
        <p className="text-sm md:text-base font-mono">© 2025 Verma</p>

        <div className="flex flex-col items-center text-center">
          <span className="text-xs md:text-sm">
            "As an engineer, I try to make things smarter and better every day…
          </span>
          <span className="text-xs md:text-sm">
            though sometimes the only thing I fix is my sleep schedule (and even that crashes often)."
          </span>
        </div>

        <p className="text-sm md:text-base font-mono">Cool Engineer ❤</p>
      </footer>
    </div>
  );
}

export default Home;
