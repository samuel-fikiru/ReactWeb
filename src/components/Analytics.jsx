import React from "react";
import laptop from "../assets/laptop.jpg";

function Analytics() {
  return (
    <div className="text-black bg-white flex flex-col items-center justify-center md:flex-row gap-10 p-10">
      <div>
        <img src={laptop} className="mx-auto" alt="" />
      </div>
      <div className="p-5 ">
        <h2 className="text-[#00df9a] uppercase font-bold md:text-xl">
          Data Analytics Dashboard
        </h2>
        <h1 className="text-black font-bold text-xl sm:text-3xl md:text-4xl my-3">
          Manage Data Analytics Centerally
        </h1>
        <p className="">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quibusdam,
          est sint omnis at et laudantium neque aspernatur, ea optio amet
          explicabo cum quo ipsam quidem! Distinctio magnam quas sunt assumenda?
        </p>
        <div className="w-full flex">
          <button className="text-[#00df9a] bg-black text-sm font-bold py-2 mt-6 rounded w-40 mt-3 mx-auto md:mx-0">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
