import React from 'react'
import { Link } from 'react-router-dom'

import { useContext } from 'react';
// context leri ulanmak ucin cagyryarys 
import { ThemeContext } from '../../context/ThemeContext';
import { CartContext } from '../../context/CartContext';

function Navbar() {
  // context daki value lari ulanyarys
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { cart } = useContext(CartContext);

  return (
    <nav className={`sticky top-0 ${theme === 'light' ? 'bg-gray-200 text-gray-800' : 'bg-gray-800 text-white'} p-4 w-full`}>
        <div className="container mx-auto flex justify-between items-center">
            <div className="text-lg font-bold">My App</div>
            <div className="space-x-4">
                <Link to='/admin'>Home</Link>
                <Link to='/admin/about'>About</Link>
                <button>Cart: {cart.length}</button>
                <button 
                onClick={toggleTheme}
                className="bg-blue-500 hover:bg-blue-700 hover:cursor-pointer text-white font-bold py-2 px-4 rounded">
                   {theme === 'light' ? 'Dark Mode' : 'Light Mode'} 
                </button>
            </div>

        </div>
    </nav>
  )
}

export default Navbar