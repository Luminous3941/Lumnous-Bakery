import React from 'react';
import slideData from '../slideData.json'
import Slider from "react-slick";
// import { motion } from 'framer-motion';

const GoodSlide = () => {

    const settings = {
        dots: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 3000,
        autoplaySpeed: 2000,
        cssEase: "linear"
      };

    return (
        <div className="relative w-full mt-36 h-[500px] overflow-hidden rounded">
            <Slider {...settings}>
                {slideData.map((slides, index) => (
                <div
                    key={index}
                    className="relative w-full h-[500px] flex-shrink-0"
                    style={{ width: '100vw' }}
                >
                    <img
                    src={slides.image}
                    alt={slides.title}
                    className="w-full h-full object-cover"
                    />
                    {/* Text Overlay */}
                    <div className="absolute inset-0 grid items-center justify-center p-5 bg-black bg-opacity-40">
                    <h2 className="text-white text-5xl md:text-7xl font-extrabold w-[40%] ">Order your Cake from us </h2>
                    <p className='text-white text-sm w-[75%]'>{slides.text}</p>
                    <a href={slides.proLink} 
                    className='bg-white text-black font-semibold text-center rounded-lg py-2 px-4 w-[30%] transition ease-in duration-300 truncate hover:bg-pink-400 hover:text-white '
                    >
                        Our Products
                    </a>
                    </div>
                </div>
                ))}
            </Slider>
        </div>
    );
};

export default GoodSlide;
