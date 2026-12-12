import React from "react";

const NewsLetter = () => {
  return (
    <div className="text-white">
      <div>
        <h1>Want tips and tricks to optimize your flow?</h1>
        <p>Sign up to our newsletter and stay up to date.</p>
      </div>
      <div>
        <input type="text" />
        <button className="text-black text-sm font-bold bg-[#3efabe] py-1 rounded w-35 mt-3">
          Get Started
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
