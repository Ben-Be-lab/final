import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/Logo.png'

const Navbar = () => {
  return (
    <nav className='flex items-center bg-green-600 p-4 px-8 text-white'>
      {/* 1. LOGO SECTION - Stays on the left */}
      <div className="flex-1">
        <img src={Logo} className='w-20 h-20 object-contain' alt="logo" />
      </div>

      {/* 2. CENTER LINKS SECTION - Centered in the middle */}
      <div className='flex gap-6 font-medium'>
        <Link to="/" className="hover:text-green-200">Home</Link>
        <Link to='/About' className="hover:text-green-200">About</Link>
        <Link to="/Contacts" className="hover:text-green-200">Contacts</Link>
        <Link to="/Services" className="hover:text-green-200">Services</Link>
      </div>

      {/* 3. AUTH SECTION - Pushed to the right corner */}
      <div className='flex flex-1 justify-end gap-6 font-medium'>
        <Link to="/Register" className="hover:text-green-200">Register</Link>
        <Link to="/Login" className="hover:text-green-200">Login</Link>
      </div>
    </nav>
  )
}

export default Navbar