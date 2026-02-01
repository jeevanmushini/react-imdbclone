import React from 'react'
import MovieLogo from '../assets/movielogo.avif'
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <div className='bg-black flex border space-x-8 items-center pl-3 py-3'>
        <img className='w-[50px] rounded-xl' src={MovieLogo} alt="" />
        <Link className='text-lg font-sans font-extrabold text-cyan-300 hover:text-blue-500' to="/">Movies</Link>
        <Link className='text-lg font-sans font-extrabold text-cyan-300 hover:text-blue-500' to="/watchlist">Watchlist</Link>
    </div>
  )
}

export default Navbar