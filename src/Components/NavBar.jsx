import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

export default function NavBar({ mobileMenuShow, setMobileMenuShow }) {
    const cartProducts = useSelector(state => state.cartStore.emptyArray);
    const websiteBaseUrl = window.location.origin + '/'

    function math_round(v) {
        return Math.round(v * 100) / 100;
    }
    let [open, setOpen] = useState(false)
    let [opentwo, setOpentwo] = useState(false)
    function show() {
        setMobileMenuShow(!mobileMenuShow)
    }
    return (
        <header className="bg-black sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center py-4">
                {/* <!-- Left section: Logo --> */}

                <div className="text-[#f00] text-3xl font-bold my-2">
                    UrbanCart
                </div>


                {/* <!-- Hamburger menu (for mobile) --> */}
                <div className="flex lg:hidden">
                    <button className="text-white" onClick={show}>

                    </button>
                </div>

                {/* <!-- Center section: Menu --> */}
                <nav className="hidden lg:flex md:flex-grow justify-center">
                    <ul className="flex justify-center space-x-4 text-white">
                        <li><Link to="/" className="hover:text-[#c3c3c3] font-semibold">Home</Link></li>

                        {/* <!-- Men Dropdown --> */}

                        <li
                            className="relative group"
                            onMouseEnter={() => setOpen(true)}
                            onMouseLeave={() => setOpen(false)}
                        >
                            <Link to="/"
                                className="hover:text-[#c3c3c3] font-semibold flex items-center">Men</Link>

                            {open && (
                                <ul
                                    className="absolute left-0 bg-white text-black space-y-2 mt-1 p-2 rounded shadow-lg"

                                >
                                    <li>
                                        <Link to="/shop"
                                            className="min-w-40 block px-4 py-2 hover:bg-primary hover:text-white rounded"
                                        >Men Item 1</Link>
                                    </li>
                                    <li>
                                        <Link to="/cart"
                                            className="min-w-40 block px-4 py-2 hover:bg-primary hover:text-white rounded"
                                        >Men Item 2</Link>
                                    </li>
                                    <li>
                                        <Link to="/register"
                                            className="min-w-40 block px-4 py-2 hover:bg-primary hover:text-white rounded"
                                        >Men Item 3</Link>
                                    </li>
                                </ul>
                            )}
                        </li>


                        {/* <!-- Women Dropdown --> */}


                        <li
                            className="relative group"
                            onMouseEnter={() => setOpentwo(true)}
                            onMouseLeave={() => setOpentwo(false)}
                        >
                            <Link to="shop.html" className="hover:text-[#c3c3c3] font-semibold flex items-center">
                                Women
                            </Link>
                            {opentwo && (
                                <ul className="absolute left-0 bg-white text-black space-y-2 mt-1 p-2 rounded shadow-lg">
                                    <li>
                                        <Link to="/" className="min-w-40 block px-4 py-2 hover:bg-primary hover:text-white rounded"
                                        >Women Item 1 </Link>
                                    </li>
                                    <li>
                                        <Link to="/shop" className="min-w-40 block px-4 py-2 hover:bg-primary hover:text-white rounded"
                                        >Woman Item 2 </Link>
                                    </li>
                                    <li>
                                        <Link to="cart" className="min-w-40 block px-4 py-2 hover:bg-primary hover:text-white rounded"
                                        >Woman Item 3 </Link>
                                    </li>
                                </ul>
                            )}
                        </li>


                        <li><Link to="/shop" className="hover:text-[#c3c3c3] font-semibold">Shop</Link></li>
                        <li><Link to="/404" className="hover:text-[#c3c3c3] font-semibold">Product</Link></li>
                        {/* <li><Link to="404.html" className="hover:text-[#c3c3c3] font-semibold">404 page</Link></li> */}
                        <li><Link to="/cart" className="hover:text-[#c3c3c3] font-semibold">Checkout</Link></li>
                    </ul>
                </nav>

                {/* <!-- Right section: Buttons (for desktop) --> */}
                <div className="hidden lg:flex items-center space-x-4 relative">
                    <Link to="/register"
                        className="bg-primary border border-primary hover:bg-transparent text-white hover:text-primary font-semibold px-4 py-2 rounded-full inline-block">Register</Link>
                    <Link to="/404"
                        className="bg-primary border border-primary hover:bg-transparent text-white hover:text-primary font-semibold px-4 py-2 rounded-full inline-block">Login</Link>
                    <div className="relative group cart-wrapper">
                        <button>
                            <img src={websiteBaseUrl + "images/cart-shopping.svg"} alt="Cart" className="h-6 w-6 group-hover:scale-120" />
                        </button>
                        {/* <!-- Cart dropdown --> */}
                        <div className="absolute right-0 mt-1 w-80 bg-white shadow-lg p-4 rounded hidden group-hover:block">
                            <div className="space-y-4" style={{ maxHeight: "260px", 'overflow': 'scroll' }}>
                                {/* <!-- product item --> */}

                                {cartProducts.map((v, i) => (

                                    <div className="flex items-center justify-between pb-4 border-b border-gray-line">
                                        <div className="flex items-center">
                                            <img src={websiteBaseUrl + v.image} alt="Product" className="h-12 w-12 object-cover rounded mr-2" />
                                            <div>
                                                <p className="font-semibold">{v.name}</p>
                                                <p className="text-sm">{v.quantity}</p>
                                            </div>
                                        </div>
                                        <p class="font-semibold">{math_round(v.price * v.quantity)}</p>
                                    </div>

                                )
                                )}
                            </div>
                            <Link to="/cart" className="block text-center mt-4 border border-primary bg-primary hover:bg-transparent text-white hover:text-primary py-2 rounded-full font-semibold">Go to Cart</Link>
                        </div>
                    </div>
                    <Link className="text-white hover:text-[#c3c3c3] group">
                        <img src={websiteBaseUrl + "images/search-icon.svg"} alt="Search"
                            className="h-6 w-6 transition-transform transform group-hover:scale-120" />
                    </Link>
                    {/* <!-- Search field --> */}
                    <div
                        className="hidden absolute top-full right-0 mt-2 w-full bg-white shadow-lg p-2 rounded">
                        <input type="text" className="w-full p-2 border border-gray-300 rounded"
                            placeholder="Search for products..." />
                    </div>
                </div>
            </div>
        </header >
    )
}












