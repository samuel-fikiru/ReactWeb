import React from "react";

const Cards = () => {
  return (
    <div className="bg-white p-15  items-center justify-center">
      <div className="w-60 rounded-xl flex flex-col items-center shadow-xl py-10 relative text-sm">
        <img
          className="w-15 absolute -top-8 left-25"
          src="src\assets\single.png"
          alt=""
        />
        <h2 className="font-bold text-xl">Single User</h2>
        <h2 className="font-bold text-xl text-center w-[70%] border-b py-3 border-b-gray-300">
          $149
        </h2>
        <hr />
        <p className="text-center w-[80%] border-b py-2 border-b-gray-300">
          500 GB Storage
        </p>{" "}
        <hr />
        <p className="text-center w-[80%] border-b py-2 border-b-gray-300">
          1 User Allowed
        </p>{" "}
        <hr />
        <p className="text-center w-[80%] border-b py-2 border-b-gray-300">
          Sign up to 2GB
        </p>{" "}
        <hr />
        <button className="text-black text-sm font-semibold bg-[#33d4a1] py-2 rounded w-38 mt-5">
          Notify Me
        </button>
      </div>
    </div>
  );
};

export default Cards;
