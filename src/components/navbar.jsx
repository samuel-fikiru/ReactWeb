import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

function Navbar() {
  return (
    <div className="text-white flex  justify-between max-w-[1200px] mx-auto  items-center h-20 p-10">
      <h1 className="w-full text-3xl font-bold  text-[#00df9a]">React.</h1>
      <div>
        <ul className="flex justify-evenly hidden gap-5">
          <li className="text-sm">HOME</li>
          <li className="text-sm">COMPANY</li>
          <li className="text-sm">RESOURCES</li>
          <li className="text-sm">ABOUT</li>
          <li className="text-sm">CONTACT</li>
        </ul>
        <div>
          <AiOutlineMenu size={20} />
        </div>
        <div>
          <ul className="fixed left-0 top-0 pl-5 pt-10">
            <li className="text-sm mb-px">HOME</li>
            <li className="text-sm mb-px">COMPANY</li>
            <li className="text-sm mb-px">RESOURCES</li>
            <li className="text-sm mb-px">ABOUT</li>
            <li className="text-sm mb-px">CONTACT</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
