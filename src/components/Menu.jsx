import React from 'react'
import menu from '../menu.json'

const Menu = () => {
  return (
    <div className='w-[90%] mx-[5%] my-5 border-b-4 border-gray-300 pb-8 '>
        <div className='grid justify-start items-start '>
            <h2 className='text-3xl font-semibold mb-3'>Explore our Menu</h2>
            <p className='w-[60%] m-4 text-gray-600 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente in explicabo fugit perferendis mollitia duci
                mus nobis ullam consectetur ex nihil, tempora sunt obcaecati odit incidunt ab! Obcaecati magni dolore deserunt.
            </p>
        </div>
        <div className='flex justify-between items-center text-center'>
            {menu.map((menus, index) =>(
                 <div key={index}>
                    <img 
                        src={menus.image} 
                        alt={menus.title} 
                        className='rounded-full w-24 h-24 object-cover hover:border-4 hover:border-pink-400' 
                    />
                    <p className='text-gray-500 mt-2'>{menus.title}</p>
                 </div>
            )
            )}
        </div>
    </div>
  )
}

export default Menu
