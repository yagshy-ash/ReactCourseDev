import React from 'react'
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { CartContext } from '../context/CartContext';

const products = [
  {
    "id": 1,
    "name": "Wireless Mouse",
    "price": 24.99
  },
  {
    "id": 2,
    "name": "Mechanical Keyboard",
    "price": 79.90
  },
  {
    "id": 3,
    "name": "USB-C Charger",
    "price": 19.50
  },
  {
    "id": 4,
    "name": "Bluetooth Speaker",
    "price": 45.00
  },
  {
    "id": 5,
    "name": "27-inch Monitor",
    "price": 249.99
  },
  {
    "id": 6,
    "name": "Gaming Headset",
    "price": 89.99
  },
  {
    "id": 7,
    "name": "External SSD 1TB",
    "price": 119.95
  },
  {
    "id": 8,
    "name": "Webcam HD",
    "price": 39.99
  },
  {
    "id": 9,
    "name": "Laptop Stand",
    "price": 29.99
  },
  {
    "id": 10,
    "name": "Smart Watch",
    "price": 199.00
  }
]

function Home() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { cart, addToCart } = useContext(CartContext);
  return (
    <div className="h-screen flex items-start justify-center">
      <div className="bg-gray-800 text-white p-2 rounded shadow-md">
        <h1 className="text-2xl font-bold mb-4">Product List</h1>
        <div className="flex flex-wrap justify-between items-center mb-4">
          {products.map(product => (
            <div key={product.id} className="bg-gray-700 flex flex-col space-between h-52 w-48 p-4 rounded shadow-md mb-2">
              {product.name} - ${product.price.toFixed(2)}
              <button
                onClick={addToCart.bind(null, product)}
                className="bg-blue-500 hover:bg-blue-700 hover:cursor-pointer text-white font-bold py-2 px-4 rounded mt-2">
                  Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home