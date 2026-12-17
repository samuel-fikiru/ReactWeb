import React from "react";
import Single from "../assets/single.png";
import Double from "../assets/double.png";
import Triple from "../assets/triple.png";

const Cards = () => {
  return (
    <div className="bg-white p-10 pt-40 grid justify-center lg:grid-cols-3 gap-8 ">
      <div className="rounded-xl shadow-xl flex flex-col p-4 my hover:scale-105 transition duration-300 ease-in-out text-center  mb-20">
        <img className="w-25 mx-auto ml-10 -mt-25" src={Single} alt="" />
        <h1 className="font-bold my-4 text-xl">Single User</h1>
        <p className="border-b font-bold pb-5 text-xl">$149</p>
        <div className="font-medium">
          <p className="border-b py-2">500 GB Storage</p>
          <p className="border-b py-2">1 User Allowed</p>
          <p className="border-b py-2 ">Sign up to 2GB</p>
        </div>

        <button className="text-black text-sm font-semibold bg-[#33d4a1] py-2 rounded w-38 mt-5">
          Start Trail
        </button>
      </div>
      <div className="rounded-xl w-full shadow-xl px-10 py-10 mt-5 hover:scale-105 transition duration-300 ease-in-out text-center  mb-20 bg-gray-100">
        <img className="w-25 mx-auto ml-10 -mt-25" src={Double} alt="" />
        <h1 className="font-bold my-4 text-xl">Partnership</h1>
        <p className="border-b font-bold pb-5 text-xl">$149</p>
        <div className="font-medium">
          <p className="border-b py-2">500 GB Storage</p>
          <p className="border-b py-2">1 User Allowed</p>
          <p className="border-b py-2 ">Sign up to 2GB</p>
        </div>

        <button className="bg-black text-sm font-semibold text-[#33d4a1] py-2 rounded w-38 mt-5">
          Start Trail
        </button>
      </div>
      <div className="rounded-xl w-full shadow-xl px-10 py-10 hover:scale-105 transition duration-300 ease-in-out text-center   mb-20">
        <img className="w-25 mx-auto ml-10 -mt-25" src={Triple} alt="" />
        <h1 className="font-bold my-4 text-xl">Single User</h1>
        <p className="border-b font-bold pb-5 text-xl">$149</p>
        <div className="font-medium">
          <p className="border-b py-2">500 GB Storage</p>
          <p className="border-b py-2">1 User Allowed</p>
          <p className="border-b py-2 ">Sign up to 2GB</p>
        </div>

        <button className="text-black text-sm font-semibold bg-[#33d4a1] py-2 rounded w-38 mt-5">
          Start Trail
        </button>
      </div>
    </div>
  );
};

export default Cards;
