import React from 'react'

const Footer = () => {
  return (
    <div className='bg-black text-white mt-4'>
        <div className='w-[90%] mx-[5%] pt-12 '>
            <div className='border-b-2 border-gray-400 grid md:flex h-full justify-between items-start pb-5 '>
                <div className='space-y-3 w-full md:w-[50%] mb-2 '>
                    <p className='text-3xl mb-2 font-semibold '>Luminous<span className='text-pink-400'>Bakery</span></p>
                    <p className='text-gray-300 text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem aut quidem, odit cum ducimus harum deserunt nam molestias adipisci
                        repudiandae aliquam beatae architecto impedit! Nobis facilis repudiandae repellat illo blanditiis!
                    </p>
                    <div className='space-x-3'>
                        <a className='w-[30px] h-[30px] py-1 px-2 text-xl hover:bg-blue-600 text-white bg-[#1f242d] border-2 rounded-full border-gray-500' href="#"><i class='bx bxl-linkedin' ></i></a>
                        <a className='w-[30px] h-[30px] py-1 px-2 text-xl hover:bg-blue-600 text-white bg-[#1f242d] border-2 rounded-full border-gray-500' href="#"><i class='bx bxl-twitter'></i></a>
                        <a className='w-[30px] h-[30px] py-1 px-2 text-xl hover:bg-orange-400 text-white  bg-[#1f242d] border-2 rounded-full border-gray-500' href="#"><i class='bx bxl-instagram-alt' ></i></a>
                    </div>
                </div>
                <div className='space-y-2 w-full min-w-0 md:w-[24%]'>
                    <p className='text-2xl font-semibold text-white  md:mb-2'>Company</p>
                    <div className='flex flex-wrap gap-2 md:grid justify-between '>
                        <a className='text-gray-300 text-sm break-words' href="#">Home</a>
                        <a className='text-gray-300 text-sm break-words' href="#">About Us</a>
                        <a className='text-gray-300 text-sm break-words' href="#">Delivery</a>
                        <a className='text-gray-300 text-sm break-words' href="#">Privacy policy</a>
                    </div>
                </div>
                <div className='space-y-2 w-full min-w-0 md:w-[24%]'>
                    <p className='text-2xl font-semibold text-white mb-2'>Contact Us</p>
                    <div className='flex flex-wrap gap-2 md:grid justify-between '>
                        <a className='text-gray-300 text-sm break-words' href="#">+234 9039413863</a>
                        <a className='text-gray-300 text-sm break-words' href="#">luminous3941@gmail.com</a>
                    </div>
                </div>
            </div>
            <div className=' grid justify-center items-center mx-auto pt-5 pb-3 '>
                <p className='text-gray-300 text-sm'>Copyright 2024 LuminousBakery.com  All right reserved.</p>
            </div>
        </div>
    </div>
  )
}

export default Footer
