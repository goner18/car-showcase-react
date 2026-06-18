import React from 'react'

const Navbar = () => {
  return (
    <div className=' flex items-center uppercase px-10 py-10 justify-between m-0'>
      <h4 className='bg-black rounded-full text-white text-xs px-3 py-3 items-center'>target  audience </h4>
      <button className=' uppercase bg-gray-100 rounded-full text-xs px-3 py-3 cursor-pointer '>FEATURED CARS</button>
    </div>
  )
}

export default Navbar