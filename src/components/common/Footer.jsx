import React from 'react'
import { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';

function Footer() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`${theme === 'light' ? 'bg-gray-200 text-gray-800' : 'bg-gray-800 text-white'} fixed bottom-0 p-4 w-full`}>
      <p>&copy; 2026 My App. All rights reserved.</p>
      <button 
      onClick={toggleTheme}
      className="bg-blue-500 hover:bg-blue-700 hover:cursor-pointer text-white font-bold py-2 px-4 rounded">
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'} 
      </button>
    </div>
  )
}

export default Footer