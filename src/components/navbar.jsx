import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import Menu from "./Menu";

function Navbar() {
  const [nav, setNav] = useState(false);
  const handleNav = () => {
    setNav(!nav);
  };

  return (
    <div className="text-white flex  justify-between max-w-300 mx-auto  items-center h-20 p-10">
      <h1 className=" text-3xl font-bold  text-[#00df9a]">React.</h1>
      <div>
        <ul className="hidden md:flex items-center justify-evenly gap-5 font-medium">
          <li className="text-sm">Home</li>
          <li className="text-sm">Account</li>
          <li className="text-sm">SignIn</li>
          <li className="text-sm px-5 py-2 bg-amber-50 rounded  text-black">Get Started</li>
        </ul>
        <div onClick={handleNav} className="block md:hidden">
          {nav ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />}
        </div>

        <div
          className={
            nav
              ? " fixed left-0 top-0  w-[60%] border-r border-r-gray-900 h-full bg-[#000300] transition-all  duration-500 ease-in-out"
              : " fixed -left-full"
          }
        >
          <h1 className="w-full text-3xl font-bold  text-[#00df9a] p-5">
            React.
          </h1>

          <ul className="pl-5 pt-15 uppercase">
            <li className="text-sm mb-2 border-b pb-2  border-b-gray-900">
              home
            </li>
            <li className="text-sm mb-2 border-b pb-2  border-b-gray-900">
              company
            </li>
            <li className="text-sm mb-2 border-b pb-2  border-b-gray-900">
              resources
            </li>
            <li className="text-sm mb-2 border-b pb-2  border-b-gray-900">
              about
            </li>
            <li className="text-sm mb-2 border-b pb-2  border-b-gray-900">
              contact
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
/*
          <Menu
            ulStyle="pl-10 pt-24 uppercase"
            liStyle="text-sm mb-2 border-b pb-2  border-b-gray-900"
          />
*/
export default Navbar;
