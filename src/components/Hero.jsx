import React from "react";

function Hero() {
  return (
    <div className="text-white">
      <div className="max-w-[800px] h-screen w-full mx-auto flex flex-col text-center justify-center -mt-24">
        <p className="uppercase text-[#00df9a] font-bold">Growing with data analytics</p>
        <h1 className="text-2xl ">Grow with data.</h1>
        <div>
          <p className="text-sm mt-2">Fast, flexible financing for</p>
        </div>
      </div>

      <p className="text-gray-500 ">
        Monitor your data anayltics to increase revenue for BTB, BTC & SASS
        platforms.
      </p>
      <button className="text-black bg-[#3efabe] text-sm px-5 py-1 rounded mt-5">
        Get Started
      </button>
    </div>
  );
}

export default Hero;
