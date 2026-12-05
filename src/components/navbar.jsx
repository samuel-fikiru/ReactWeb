import React from "react";

function Navbar() {
  return (
    <div className="text-white flex  justify-between w-max-[600px] mx-auto  items-center h-25 p-10">
      <h1 className="w-full text-2xl font-bold  text-[#00df9a]">React.</h1>
      <div>
        <ul className="flex justify-evenly gap-5">
          <li className="text-sm">HOME</li>
          <li className="text-sm">COMPANY</li>
          <li className="text-sm">RESOURCES</li>
          <li className="text-sm">ABOUT</li>
          <li className="text-sm">CONTACT</li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
