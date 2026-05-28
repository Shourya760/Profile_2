import React from "react";

function About() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white font-mono">
      {/* About Section */}
      <div
        id="about"
        className="flex-1 flex justify-center items-center px-16"
      >
        <div className="flex flex-row justify-center items-center gap-12 max-w-6xl">
          {/* Heading */}
          <h1 className="text-sky-300 text-2xl whitespace-nowrap">About Me »</h1>
          {/* Paragraph */}
          <p className="text-xl leading-normal text-gray-300 max-w-3xl">
            Hi, I’m currently pursuing my B.Tech in Electronics and Communication Engineering—basically 
            trying to make gadgets smarter while forgetting where I kept my own phone (spoiler: usually 
            in my hand). I spend half my time debugging circuits and the other half debugging my life, 
            and honestly, the circuits complain less. I believe resistors resist change (just like me 
            when the alarm rings), capacitors store energy (unlike me during exams), and oscilloscopes 
            are my version of Netflix—except the plot twists are just… voltage spikes. When I’m not 
            buried under assignments, you’ll probably find me passionately explaining memes like they’re
             research papers nobody asked for.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black text-gray-400 border-t border-gray-700 px-16 py-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 text-center">
          {/* Column 1 */}
          <div className="flex flex-col items-center flex-1">
            <h2 className="text-sky-300 text-2xl mb-3">10+</h2>
            <p className="text-1sm">Group Study Buddies </p>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col items-center flex-1">
            <h2 className="text-sky-300 text-2xl mb-3">0.5</h2>
            <p className="text-1sm">Projects actually finished </p>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col items-center flex-1">
            <h2 className="text-sky-300 text-2xl mb-3">∞</h2>
            <p className="text-1sm">Times I said “I’ll start tomorrow” 📅</p>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col items-center flex-1">
            <h2 className="text-sky-300 text-2xl mb-3">999+</h2>
            <p className="text-1sm">Unread Emails </p>
          </div>

          {/* Column 5 */}
          <div className="flex flex-col items-center flex-1">
            <h2 className="text-sky-300 text-2xl mb-3">∞</h2>
            <p className="text-1sm">Cups of Tea & Coffee fueling survival ☕</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default About;
