import React from 'react'

function Navbar(){
  return (
    <div className='text-white flex w-full justify-between p-10'>
        <h1 className=' text-2xl font-bold  text-[#00df9a]'>
            React.
        </h1>
        <div>
            <ul className='flex justify-evenly gap-10 '>
                <li>HOME</li>
                <li>COMPANY</li>
                <li>RESOURCES</li>
                <li>ABOUT</li>
                <li>CONTACT</li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar;