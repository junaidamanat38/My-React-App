import React, { useState } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../Pages/CartSlice";
import { Link } from 'react-router-dom';
export default function PopularProduct() {

    const dispatch = useDispatch();
    const PopularProduct = useSelector(state => state.cartStore.PopularProduct);

    return (
 <section className="py-10">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8">Latest products</h2>
        <div className="flex flex-wrap -mx-4">
          {/* <!-- Product 1 -->  */}
          {PopularProduct.map((v, i) => (
            <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-8" key={i}>
              <div className="bg-white p-3 rounded-lg shadow-lg text-center">
                <img src={v.image} alt="Product 1" className="w-full object-cover mb-4 rounded-lg" />
                <Link to="#" className="text-lg font-semibold mb-2">{v.name}</Link>
                <p className=" my-2">Men</p>
                <div className="flex items-center  mb-4 ml-[70px]">
                  <span className="text-lg font-bold text-primary">${v.price}</span>
                  <span className="text-sm line-through ml-2">$24.99</span>
                </div>
                <button onClick={() => dispatch(addToCart(v))} className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full w-full">Add to Cart</button>
              </div>
            </div>
          ))}


        </div>
      </div>
    </section>


         )
}
