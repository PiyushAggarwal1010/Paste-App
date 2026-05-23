import React from 'react'
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='flex justify-between items-center px-6 py-4 mb-6 bg-white shadow-md rounded-xl'>

      <h1 className='text-xl font-bold text-blue-600'>
        PasteApp
      </h1>

      <div className='flex gap-6 font-medium'>
        <NavLink 
          to={'/'}
          className={({ isActive }) =>
            `transition duration-200 ${
              isActive 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600 hover:text-blue-500'
            }`
          }
        >
          Home
        </NavLink>

        <NavLink 
          to='/pastes'
          className={({ isActive }) =>
            `transition duration-200 ${
              isActive 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600 hover:text-blue-500'
            }`
          }
        >
          Pastes
        </NavLink>
      </div>

    </div>
  )
}

export default Navbar