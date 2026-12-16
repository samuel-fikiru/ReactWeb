import React from "react";

const NewsLetter = () => {
  return (
    <div className="text-white py-20 px-6 lg:flex lg:items-center lg:justify-center lg:gap-20">
      <div className="mb-10">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
          Want tips and tricks to optimize your flow?
        </h1>
        <p>Sign up to our newsletter and stay up to date.</p>
      </div>
      <div>
        <div className="w-full flex flex-col md:flex-row items-center justify-center gap-5 mb-5">
          <input
            type="email"
            className="w-full py-1.5 text-md border rounded-md bg-white outline-0 placeholder:text-gray-600 pl-3  placeholder:text-sm placeholder:italic text-black"
            placeholder="Enter your email "
          />
          <button className="text-black text-sm font-semibold bg-[#3efabe] py-2 rounded w-40">
            Notify Me
          </button>
        </div>
        <p>
          We care about your privacy of data, Read our
          <a className="ml-2 underline text-[#3efabe]" href="">
            Privacy Policy.
          </a>
        </p>
      </div>
    </div>
  );
};

export default NewsLetter;
