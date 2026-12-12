import slideData from '../slideData.json'
import Slider from "react-slick";
// import { motion } from 'framer-motion';

const GoodSlide = () => {

    const settings = {
        dots: false,
        lazyLoad: "ondemand",
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 3000,
        autoplaySpeed: 2000,
        cssEase: "linear"
      };

    return (
        <div className="relative w-full mt-24 sm:mt-32 h-80 sm:h-[420px] lg:h-[500px] overflow-hidden rounded">
            <Slider {...settings}>
                {slideData.map((slides, index) => (
                <div
                    key={index}
                    className="relative w-full h-80 sm:h-[420px] lg:h-[500px]"
                >
                    <img
                    src={slides.image}
                    alt={slides.title}
                    decoding="async"
                    fetchPriority={index === 0 ? "high" : "auto"}
                    className="w-full h-full object-cover"
                    />
                    {/* Text Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-center items-start gap-4 px-5 sm:px-10 bg-black bg-opacity-40">
                    <h2 className="text-white text-3xl sm:text-5xl lg:text-7xl font-extrabold max-w-xl ">Order your Cake from us </h2>
                    <p className='text-white text-sm max-w-md'>{slides.text}</p>
                    <a href={slides.proLink} 
                    className='bg-white text-black font-semibold text-center rounded-lg py-2 px-4 transition ease-in duration-300 hover:bg-pink-400 hover:text-white '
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
