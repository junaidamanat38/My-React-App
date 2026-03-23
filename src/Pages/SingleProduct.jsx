import React, { useState } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from './CartSlice';
export default function SingleProduct() {
    const cartProducts = useSelector(state => state.cartStore.cartProducts);
    const dispatch = useDispatch();
    const websiteBaseUrl = window.location.origin + '/'

    let [count, setCount] = useState(1)
    let index = window.location.pathname.replace('/single-product/', '');
    function math_round(v) {
        return Math.round(v * 100) / 100;
    }

    return (
        <>
            <section className="pt-6 bg-gray-50">
                <div className="container mx-auto px-4">
                    <ol className="list-reset flex">
                        <li><a href="index.html" className="font-semibold hover:text-primary">Home</a></li>
                        <li><span className="mx-2">&gt;</span></li>
                        <li><a href="shop.html" className="font-semibold hover:text-primary">Shop</a></li>
                        <li><span className="mx-2">&gt;</span></li>
                        <li><a href="category.html" className="font-semibold hover:text-primary">T-shirts</a></li>
                        <li><span className="mx-2">&gt;</span></li>
                        <li>Preppy T-shirt</li>
                    </ol>
                </div>
            </section>

            <section>
                <div className="container mx-auto px-4">
                    <div className="py-6">
                        <div className="flex flex-col lg:flex-row gap-6">

                            <div className="w-full lg:w-1/2">
                                <div className="grid gap-4">
                                    <div>
                                        <img
                                            className="h-auto w-full max-w-full rounded-lg object-cover object-center md:h-[480px]"
                                            src={cartProducts[index]?.image}
                                            alt="Main Product Image" />
                                    </div>

                                    <div className="grid grid-cols-5 gap-4">
                                        <div>
                                            <img src={websiteBaseUrl + "/images/single-product/2.jpg"}
                                                className="object-cover object-center max-h-30 max-w-full rounded-lg cursor-pointer"
                                            />
                                        </div>
                                        <div>
                                            <img src="/images/single-product/311.jpg"
                                                className="object-cover object-center max-h-30 max-w-full rounded-lg cursor-pointer"
                                            />
                                        </div>
                                        <div>
                                            <img src="/images/single-product/7.jpg"
                                                className="object-cover object-center max-h-30 max-w-full rounded-lg cursor-pointer"
                                            />
                                        </div>
                                        <div>
                                            <img src="/images/single-product/12.jpg"
                                                className="object-cover object-center max-h-30 max-w-full rounded-lg cursor-pointer"
                                            />
                                        </div>
                                        <div>
                                            <img src="/images/single-product/9.jpg"
                                                className="object-cover object-center max-h-30 max-w-full rounded-lg cursor-pointer"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full lg:w-1/2 flex flex-col justify-between">

                                <div className="pb-8 border-b border-gray-line">

                                    <h1 className="text-3xl font-bold mb-4">{cartProducts[index]?.name}</h1>

                                    <div className="flex items-center mb-8">
                                        <span>★★★★★</span>
                                        <span className="ml-2">(0 Reviews)</span>
                                        <a href="#" className="ml-4 text-primary font-semibold">Write a review</a>
                                    </div>

                                    <div className="mb-4 pb-4 border-b border-gray-line">
                                        <p className="mb-2">Brand:<strong><a href="#" className="hover:text-primary"> Nike</a></strong></p>
                                        <p className="mb-2">Product code:<strong> 00123</strong></p>
                                        <p className="mb-2">Availability:<strong> In Stock</strong></p>
                                    </div>

                                    <div className="text-2xl font-semibold mb-8">
                                        ${math_round(cartProducts[index]?.price * count)}
                                    </div>

                                    <div className="flex items-center mb-8">
                                        <button onClick={() => setCount(count > 1 ? count - 1 : 1)}
                                            className="bg-primary hover:bg-transparent border border-transparent hover:border-primary text-white hover:text-primary font-semibold w-10 h-10 rounded-full flex items-center justify-center focus:outline-none"
                                        >-</button>

                                        {/* {cartProducts[index].quntity} */}
                                        <input id="quantity" type="number" value={count}
                                            className="w-16 py-2 text-center" readOnly />

                                        <button onClick={() => setCount(count + 1)}
                                            className="bg-primary hover:bg-transparent border border-transparent hover:border-primary text-white hover:text-primary font-semibold  w-10 h-10 rounded-full focus:outline-none">+</button>
                                    </div>

                                    <button
                                        onClick={() => {
                                            dispatch(addToCart({ ...cartProducts[index], quantity: count }))
                                            alert("updated with " + count);
                                            setCount(1)
                                        }}
                                        className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full"
                                    >
                                        Add to Cart
                                    </button>

                                </div>
                                {/* <!-- Social sharing --> */}
                                <div className="flex space-x-4 my-6">
                                    <a href="#" className="w-4 h-4 flex items-center justify-center">
                                        <img src="/images/social_icons/facebook.svg" alt="Facebook"
                                            className="w-4 h-4 transition-transform transform hover:scale-110" />
                                    </a>
                                    <a href="#" className="w-4 h-4 flex items-center justify-center">
                                        <img src="/images/social_icons/instagram.svg" alt="Instagram"
                                            className="w-4 h-4 transition-transform transform hover:scale-110" />
                                    </a>
                                    <a href="#" className="w-4 h-4 flex items-center justify-center">
                                        <img src="/images/social_icons/pinterest.svg" alt="Pinterest"
                                            className="w-4 h-4 transition-transform transform hover:scale-110" />
                                    </a>
                                    <a href="#" className="w-4 h-4 flex items-center justify-center">
                                        <img src="/images/social_icons/twitter.svg" alt="Twitter"
                                            className="w-4 h-4 transition-transform transform hover:scale-110" />
                                    </a>
                                    <a href="#" className="w-4 h-4 flex items-center justify-center">
                                        <img src="/images/social_icons/viber.svg" alt="Viber"
                                            className="w-4 h-4 transition-transform transform hover:scale-110" />
                                    </a>
                                </div>


                                <div>
                                    <h3 className="text-lg font-semibold mb-2">Product Description</h3>
                                    <p>This is a premium quality t-shirt perfect for casual wear. Made with high-quality fabric
                                        to ensure comfort and durability.</p>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container mx-auto px-4">
                    <div className="py-12">
                        <div className="mt-10">
                            <div className="flex space-x-4" >
                                <button
                                    className="tab active">Description</button>
                                <button
                                    className="tab">Additional information</button>
                                <button
                                    className="tab">Size & Shape</button>
                                <button
                                    className="tab">Reviews (3)</button>
                            </div>
                            <div className="mt-8">
                                <div className="tab-content">
                                    <div className="flex flex-col lg:flex-row lg:space-x-8">
                                        <div className="w-full lg:w-1/2">
                                            <h3 className="text-xl font-semibold mb-2">With the new fashion trends and all the
                                                available shopping options, you can order your clothes online and make money
                                                without even leaving your house.</h3>
                                            <p className="mb-4">These days, you can take your own inspiration and create something
                                                new for yourself. All you need to do is read books and magazines about fashion,
                                                watch videos on YouTube, keep yourself updated on social media, and, of course,
                                                shop online!</p>
                                        </div>
                                        <div className="w-full lg:w-1/4">
                                            <h3 className="text-xl font-semibold mb-5">Material & Washing</h3>
                                            <p className="mb-2 pb-2 border-b border-gray-line">Material: <span
                                                className="font-semibold">100% cotton</span></p>
                                            <p className="mb-2 pb-2 border-b border-gray-line">Fabric: <span
                                                className="font-semibold">Soft jersey</span></p>
                                            <p className="mb-2">Care instructions: <span className="font-semibold">Machine wash at 30°C,
                                                do not tumble dry, iron on low heat, do not bleach</span></p>
                                        </div>
                                        <div className="w-full lg:w-1/4">
                                            <h3 className="text-xl font-semibold mb-5">Size & Shape</h3>
                                            <p className="mb-2 pb-2 border-b border-gray-line">Model height: <span
                                                className="font-semibold">Our model is 180 cm tall and is wearing size M</span>
                                            </p>
                                            <p className="mb-2 pb-2 border-b border-gray-line">Fit: <span
                                                className="font-semibold">Regular</span></p>
                                            <p className="mb-2 pb-2 border-b border-gray-line">Length: <span
                                                className="font-semibold">Standard</span></p>
                                            <p className="mb-2">Sleeve length: <span className="font-semibold">Short sleeves</span></p>
                                        </div>
                                    </div>
                                </div>


                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
