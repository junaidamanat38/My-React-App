import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Cart from '../Pages/Cart'
export default function MobileMenu({ mobileMenuShow }) {

    return (
        <nav className={`mobile-menu ${mobileMenuShow ? '' : 'hidden'} flex-col items-center space-y-8 lg:hidden`}>
            <ul className="w-full">
                <li><a href="index.html" className="hover:text-[#c3c3c3] font-bold block py-2">Home</a></li>

                {/* <!-- Men Dropdown --> */}
                <li className="relative group" x-data="{ open: false }">
                    <a
                        // @click="open = !open; $event.preventDefault()" 
                        className="hover:text-[#c3c3c3] font-bold  py-2 flex justify-center items-center cursor-pointer">
                        <span>Men</span>
                        <span
                        // @click.stop="open = !open"
                        >
                            <i className="open ? 'fas fa-chevron-up text-xs ml-2' : 'fas fa-chevron-down text-xs ml-2'"></i>
                        </span>
                    </a>
                    <ul className="mobile-dropdown-menu space-y-2" x-show="open">
                        <li><a href="shop.html" className="hover:text-[#c3c3c3] font-bold block pt-2 pb-3">Shop Men</a></li>
                        <li><a href="single-product-page.html" className="hover:text-[#c3c3c3] font-bold block py-2">Men item 1</a></li>
                        <li><a href="single-product-page.html" className="hover:text-[#c3c3c3] font-bold block py-2">Men item 2</a></li>
                        <li><a href="single-product-page.html" className="hover:text-[#c3c3c3] font-bold block py-2">Men item 3</a></li>
                    </ul>
                </li>

                {/* <!-- Women Dropdown --> */}
                <li className="relative group" x-data="{ open: false }">
                    <a
                        // @click="open = !open; $event.preventDefault()" 
                        className="hover:text-[#c3c3c3] font-bold py-2 flex justify-center items-center cursor-pointer">
                        <span>Women</span>
                        <span
                        //  @click.stop="open = !open"
                        >
                            <i className="open ? 'fas fa-chevron-up text-xs ml-2' : 'fas fa-chevron-down text-xs ml-2'"></i>
                        </span>
                    </a>
                    <ul className="mobile-dropdown-menu  pl-4 space-y-2" x-show="open" >
                        <li><a href="shop.html" className="hover:text-[#c3c3c3] font-bold block py-2">Shop Women</a></li>
                        <li><a href="single-product-page.html" className="hover:text-[#c3c3c3] font-bold block py-2">Women item 1</a></li>
                        <li><a href="single-product-page.html" className="hover:text-[#c3c3c3] font-bold block py-2">Women item 2</a></li>
                        <li><a href="single-product-page.html" className="hover:text-[#c3c3c3] font-bold block py-2">Women item 3</a></li>
                    </ul>
                </li>

                <li><a href="shop.html" className="hover:text-[#c3c3c3] font-bold block py-2">Shop</a></li>
                <li><a href="single-product-page.html" className="hover:text-[#c3c3c3] font-bold block py-2">Product</a></li>
                <li><a href="404.html" className="hover:text-[#c3c3c3] font-bold block py-2">404 page</a></li>
                <li><Link to="/Cart" className="hover:text-[#c3c3c3] font-bold block py-2"></Link></li>
            </ul>
            <div className="flex flex-col mt-6 space-y-2 items-center">
                <a href="register.html"
                    className="bg-primary hover:bg-transparent text-white hover:text-primary border border-primary font-semibold px-4 py-2 rounded-full flex items-center justify-center min-w-[110px]">Register</a>
                <a href="register.html"
                    className="bg-primary hover:bg-transparent text-white hover:text-primary border border-primary font-semibold px-4 py-2 rounded-full flex items-center justify-center min-w-[110px]">Login</a>
                <a href="register.html"
                    className="bg-primary hover:bg-transparent text-white hover:text-primary border border-primary font-semibold px-4 py-2 rounded-full flex items-center justify-center min-w-[110px]">Cart -&nbsp;<span>5</span>&nbsp;items</a>
            </div>
            {/* <!-- Search field --> */}
            <div
                className="  top-full right-0 mt-2 w-full bg-white shadow-lg p-2 rounded">
                <input type="text" className="w-full p-2 border border-gray-300 rounded"
                    placeholder="Search for products..." />
            </div>
        </nav>

    )
}
