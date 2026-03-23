
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom'

import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import NavBar from './NavBar';


export default function Hero() {
    return (
        <>
            {/* <NavBar/> */}
            <section>
                <div className="main-slider swiper-container">
                    <Swiper
                        modules={[Autoplay, Navigation, Pagination]}
                        spaceBetween={30}
                        slidesPerView={1}
                        loop={true}
                        autoplay={{
                            delay: 2500,      // 2.5 seconds between slides
                            disableOnInteraction: false, // keeps autoplay working even after user interaction
                        }}
                        pagination={{ clickable: true }}
                        navigation={true}
                    >
                        <SwiperSlide> <div className="swiper-slide">
                            <img src="images/main-slider/silder1.jpg" alt="Product 1" />
                            <div className="swiper-slide-content">
                                <h2 className="text-3xl md:text-7xl font-bold text-white mb-2 md:mb-4">Men</h2>
                                <p className="mb-4 text-white md:text-2xl">Experience the best in sportswear with <br />our latest collection.</p>
                                <Link to="/"
                                    className="bg-primary hover:bg-transparent text-white hover:text-white border border-transparent hover:border-white font-semibold px-4 py-2 rounded-full inline-block">Shop
                                    now</Link>
                            </div>
                        </div></SwiperSlide>
                        <SwiperSlide> <div className="swiper-slide">
                            <img src="images/main-slider/silder2.jpg" alt="Product 2" />
                            <div className="swiper-slide-content">
                                <h2 className="text-3xl md:text-7xl font-bold text-white mb-2 md:mb-4">Men</h2>
                                <p className="mb-4 text-white md:text-2xl">Discover the latest trends in Men`s <br />sportswear and casual fashion.</p>
                                <Link to="/"
                                    className="bg-white hover:bg-transparent text-black hover:text-white font-semibold px-4 py-2 rounded-full inline-block border border-transparent hover:border-white">Shop
                                    now</Link>
                            </div>
                        </div></SwiperSlide>
                        <SwiperSlide><div className="swiper-slide">
                            <img src="images/main-slider/silder3.jpg" alt="Product 3" />
                            <div className="swiper-slide-content">
                                <h2 className="text-3xl md:text-7xl font-bold text-white mb-2 md:mb-4">Accessories</h2>
                                <p className="mb-4 text-white md:text-2xl">Elevate your style with our latest <br />sportswear collection.</p>
                                <Link to="/"
                                    className="bg-primary hover:bg-transparent text-white hover:text-white border border-transparent hover:border-white font-semibold px-4 py-2 rounded-full inline-block">Shop
                                    now</Link>
                            </div>
                        </div></SwiperSlide>
                    </Swiper>
                </div>
            </section>
        </>

    )
}
