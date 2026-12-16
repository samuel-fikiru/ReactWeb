import React from "react";

const Cards = () => {
  return (
    <div className="bg-white p-10 flex items-center justify-center">
      <div className="w-60 rounded-xl flex flex-col items-center shadow-xl py-10 gap-2 relative">
        <img
          className="w-15 absolute -top-8 left-25"
          src="src\assets\single.png"
          alt=""
        />
        <h2 className="font-bold">Single User</h2>
        <h2 className="font-bold">$149</h2>
        <hr />
        <p>500 GB Storage</p> <hr />
        <p>1 User Allowed</p> <hr />
        <p>Sign up to 2GB</p> <hr />
        <button className="text-black text-sm font-semibold bg-[#3efabe] py-2 rounded w-40">
          Notify Me
        </button>
      </div>
    </div>
  );
};

export default Cards;
