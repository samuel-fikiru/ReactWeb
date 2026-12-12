import React from "react";

const NewsLetter = () => {
  return (
    <div className="text-white py-20 px-5">
      <div className="mb-10">
        <h1 className="text-2xl font-bold">
          Want tips and tricks to optimize your flow?
        </h1>
        <p>Sign up to our newsletter and stay up to date.</p>
      </div>
      <div className="w-full flex flex-row items-center gap-5">
        <input
          type="email"
          className="flex-1 h-8 border rounded bg-white outline-0 placeholder:text-gray-600 px-3"
          placeholder="Enter your email "
        />
        <button className="text-black text-sm font-semibold bg-[#3efabe] py-2 rounded w-40 mt-3">
          Notify Me
        </button>
      </div>
      <p>
        We care about your privacy of data, Read our{" "}
        <a href="">Privacy Policy.</a>
      </p>
    </div>
  );
};

export default NewsLetter;
