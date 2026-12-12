import React from "react";
import { ReactTyped, Typed } from "react-typed";

function Hero() {
  return (
    <div className="text-white">
      <div className="max-w-200 h-screen w-full mx-auto flex flex-col items-center justify-center -mt-24">
        <p className="uppercase text-[#00df9a] font-bold">
          Growing with data analytics
        </p>
        <h1 className="font-bold text-4xl sm:text-5xl md:text-7xl md:py-6">
          Grow with data.
        </h1>
        <div className="flex justify-center align-center mb-2">
          <p className="text-xl sm:text-4xl md:text-5xl  font-bold pr-2">
            Fast, flexible financing for
          </p>
          <ReactTyped
            className="font-bold text-gray-500 text-xl sm:text-4xl md:text-5xl"
            strings={["BTB", "BTC", "SASS"]}
            typeSpeed={100}
            backSpeed={140}
            loop
          />
        </div>
        <p className="text-gray-500 md:2xl text-md px-5 font-bold text-center md:py-3">
          Monitor your data anayltics to increase revenue for BTB, BTC & SASS
          platforms.
        </p>
        <button className="text-black text-sm font-bold bg-[#3efabe] py-1 rounded w-35 mt-3">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Hero;
