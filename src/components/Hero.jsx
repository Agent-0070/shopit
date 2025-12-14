import React from 'react';
//import video
import AppleVideo from '../vid/hero.mp4';
//import link
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative md:h-[800px] md:pt-35 pt-25 bg-hero bg-no-repeat bg-cover bg-center md:py-24 flex items-center justify-center">
      
      {/* 🔹 Video container */}
      <div className="relative w-full md:max-w-5xl md:h-[600px] rounded-lg overflow-hidden shadow-lg md:px-0 px-4">
        <video
          className="w-full h-auto object-cover rounded"
          src={AppleVideo}
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
    </section>
  );
};

export default Hero;
