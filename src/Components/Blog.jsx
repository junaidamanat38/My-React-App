import React from 'react'
import { Link } from 'react-router-dom'
import banner1 from '../assets/images/banner1.jpg'
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

export default function Blog() {
  return (
    <>
      {/* Our Shop */}
      <section  className="bg-white py-16 px-4">
        <div className="container mx-auto max-w-screen-xl px-4 testimonials">
          <div className="text-center mb-12 lg:mb-20">
            <h2 className="text-5xl font-bold mb-4">Discover <span className="text-primary">Our Brands</span></h2>
            <p className="my-7">Explore the top brands we feature in our store</p>
          </div>
          <div className="swiper brands-swiper-slider">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={1}
              slidesPerView={6}
              loop={true}
              autoplay={{
                delay: 2500,      // 2.5 seconds between slides
                disableOnInteraction: false, // keeps autoplay working even after user interaction
              }}
              // width={1600}
              // pagination={{ clickable: true }}
              navigation={true} >
              <SwiperSlide>    <div className="swiper-slide flex-none bg-gray-200 flex items-center justify-center rounded-md">
                <img src="images/brands/html.svg" alt="Client Logo" className="max-h-full max-w-full" />
              </div>
              </SwiperSlide>
              <SwiperSlide>   <div className="swiper-slide flex-none bg-gray-200 flex items-center justify-center rounded-md">
                <img src="images/brands/js.svg" alt="Client Logo" className="max-h-full max-w-full" />
              </div></SwiperSlide>
              <SwiperSlide> <div className="swiper-slide flex-none bg-gray-200 flex items-center justify-center rounded-md">
                <img src="images/brands/laravel.svg" alt="Client Logo" className="max-h-full max-w-full" />
              </div></SwiperSlide>
              <SwiperSlide>    <div className="swiper-slide flex-none bg-gray-200 flex items-center justify-center rounded-md">
                <img src="images/brands/php.svg" alt="Client Logo" className="max-h-full max-w-full" />
              </div>
              </SwiperSlide>
              <SwiperSlide>    <div className="swiper-slide flex-none bg-gray-200 flex items-center justify-center rounded-md">
                <img src="images/brands/react.svg" alt="Client Logo" className="max-h-full max-w-full" />
              </div></SwiperSlide>
              <SwiperSlide>  <div className="swiper-slide flex-none bg-gray-200 flex items-center justify-center rounded-md">
                <img src="images/brands/tailwind.svg" alt="Client Logo" className="max-h-full max-w-full" />
              </div></SwiperSlide>
              <SwiperSlide>   <div className="swiper-slide flex-none bg-gray-200 flex items-center justify-center rounded-md">
                <img src="images/brands/typescript.svg" alt="Client Logo" className="max-h-full max-w-full" />
              </div></SwiperSlide>
            </Swiper></div>
        </div>
      </section>
      {/* Our Shop */}
      <section id="banner" className="relative my-16">
        <div className="container mx-auto px-4 py-20 rounded-lg relative bg-cover bg-center"
          style={{
            backgroundImage: `url('${banner1}')`
          }}  >
          <div className="absolute inset-0 bg-black opacity-40 rounded-lg"></div>
          <div className="relative flex flex-col items-center justify-center h-full text-center text-white py-20">
            <h2 className="text-4xl font-bold mb-4">Welcome to Our Shop</h2>
            <div className="flex space-x-4">
              <Link to="#" className="bg-primary hover:bg-transparent text-white hover:text-primary border border-transparent hover:border-primary font-semibold px-4 py-2 rounded-full inline-block">Shop Now</Link>
              <Link to="#" className="bg-primary hover:bg-transparent text-white hover:text-primary border border-transparent hover:border-primary font-semibold px-4 py-2 rounded-full inline-block">New Arrivals</Link>
              <Link to="#" className="bg-primary hover:bg-transparent text-white hover:text-primary border border-transparent hover:border-primary font-semibold px-4 py-2 rounded-full inline-block">Sale</Link>
            </div>
          </div>
        </div>
      </section>
      {/* Blog section */}
      <section className="py-16">
        <div className="text-center mb-12 lg:mb-20">
          <h2 className="text-5xl font-bold mb-4">Discover <span className="text-primary">Our</span> Blog</h2>
          <p className="my-7">Stay updated with the latest trends, tips, and stories in the world of fashion</p>
        </div>
        <div className="relative items-center w-full px-5 py-12 mx-auto md:px-12 lg:px-24 max-w-7xl">
          <div className="grid w-full grid-cols-1 gap-6 mx-auto lg:grid-cols-3">
            <div className="flex flex-col p-6 bg-white rounded-xl shadow-lg">
              <img className="object-cover object-center w-full mb-8 rounded-xl" src="images/social_icons/style1.jpg" alt="blog" />
              <h2 className="mb-2 text-xs font-semibold text-primary uppercase">Fashion Trends</h2>
              <h1 className="mb-4 text-2xl font-semibold leading-none tracking-tighter text-gray-dark lg:text-3xl">Latest Shirt Trends for 2024</h1>
              <p className="flex-grow text-base font-medium leading-relaxed text-gray-txt">Explore the hottest shirt trends of 2024. From bold prints to classic styles, stay ahead of the fashion curve with our expert insights.</p>
              <div className="mt-8">
                <Link to="#" className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full w-full">Read more</Link>
              </div>
            </div>
            <div className="flex flex-col p-6 bg-white rounded-xl shadow-lg">
              <img className="object-cover object-center w-full mb-8 rounded-xl" src="images/social_icons/style2.jpg" alt="blog" />
              <h2 className="mb-2 text-xs font-semibold text-primary uppercase">Styling Tips</h2>
              <h1 className="mb-4 text-2xl font-semibold leading-none tracking-tighter text-gray-dark lg:text-3xl">How to Style Your Shirt for Any Occasion</h1>
              <p className="flex-grow text-base font-medium leading-relaxed text-gray-txt">Learn how to style your shirt for different occasions, whether it's a casual day out or a formal event. Get tips from fashion experts.</p>
              <div className="mt-8">
                <Link to="#" className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full w-full">Read more</Link>
              </div>
            </div>
            <div className="flex flex-col p-6 bg-white rounded-xl shadow-lg">
              <img className="object-cover object-center w-full mb-8 rounded-xl" src="images/social_icons/style3.jpg" alt="blog" />
              <h2 className="mb-2 text-xs font-semibold text-primary uppercase">Customer Stories</h2>
              <h1 className="mb-4 text-2xl font-semibold leading-none tracking-tighter text-gray-dark lg:text-3xl">Real Stories from Our Happy Customers</h1>
              <p className="flex-grow text-base font-medium leading-relaxed text-gray-txt">Read about the experiences of our customers. Discover how our shirts have made a difference in their lives and their personal style.</p>
              <div className="mt-8">
                <Link to="#" className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full w-full">Read more</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 lg:py-24 bg-white border-t border-gray-line">
        <div className="container mx-auto">
          <div className="flex flex-col items-center rounded-lg p-4 sm:p-0 ">
            <div className="mb-8">
              <h2 className="text-center text-xl font-bold sm:text-2xl lg:text-left lg:text-3xl">Join our newsletter and <span className="text-primary">get $50 discount</span> for your first order
              </h2>
            </div>
            <div className="flex flex-col items-center w-96 ">
              <form className="flex w-full gap-2">
                <input placeholder="Enter your email address"
                  className="w-full flex-1 rounded-full px-3 py-2 border border-gray-300 text-gray-700 placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary" />
                <button
                  className="bg-primary border border-primary hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
