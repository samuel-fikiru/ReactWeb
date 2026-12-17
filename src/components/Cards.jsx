import React from "react";


const Cards = () => {
  return (
    <div className="bg-white p-30 pt-40 grid justify-center md:grid-cols-3 md:gap-10 gap-25">
      <div className="rounded-xl w-70 shadow-xl px-10 py-10 hover:scale-105 transition duration-300 ease-in-out text-center ">
        <img
          className="w-25 mx-auto ml-10 -mt-25"
          src="src\assets\single.png"
          alt=""
        />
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
      <div className="rounded-xl shadow-xl px-10 py-10 hover:scale-105 transition duration-300 ease-in-out text-center">
        <img
          className="w-25 mx-auto ml-10 -mt-25"
          src="src\assets\double.png"
          alt=""
        />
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
      <div className="rounded-xl shadow-xl px-10 py-10 hover:scale-105 transition duration-300 ease-in-out text-center">
        <img
          className="w-25 mx-auto ml-10 -mt-25"
          src="src\assets\triple.png"
          alt=""
        />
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
