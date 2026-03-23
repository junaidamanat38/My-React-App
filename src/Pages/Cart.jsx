import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, emptyCart } from "./CartSlice";

export default function Cart() {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.cartStore.emptyArray);

    function math_round(v) {
        return Math.round(v * 100) / 100;
    }

    const [subTotal, setSubTotal] = useState(0);
    const [shipping, setShipping] = useState(100);

    useEffect(() => {
        let tv = products.reduce((prev, currentValue) => {
            return prev + currentValue.price * currentValue.quantity;
        }, 0);
        setSubTotal(tv);
    }, [products]);

    function getTax(v) {
        return v * 0.2;
    }

    return (
        <>
            <section className="bg-white py-16">
                <div className="container mx-auto px-4">
                    <h1 className="text-2xl font-semibold mb-4">Shopping Cart</h1>
                    <div className="flex flex-col md:flex-row gap-4">

                        <div className="md:w-3/4">
                            <div className="bg-white rounded-lg shadow-md p-6 mb-4">
                                <div className="overflow-x-auto">

                                    <table className="w-full">
                                        <thead>
                                            <tr>
                                                <th className="text-center md:text-left font-semibold">Product</th>
                                                <th className="text-center font-semibold">Price</th>
                                                <th className="text-center font-semibold">Quantity</th>
                                                <th className="text-center md:text-right font-semibold">Total</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {products.map((v, i) => (
                                                <tr className="pb-4 border-b border-gray-line" key={i}>
                                                    <td className="px-1 py-4">
                                                        <div className="flex items-center flex-col sm:flex-row text-center sm:text-left">
                                                            <img className="h-16 w-16 md:h-24 md:w-24 sm:mr-8 mb-4 sm:mb-0" src={v.image} alt="Product image" />
                                                            <p className="text-sm md:text-base md:font-semibold">{v.name}</p>
                                                        </div>
                                                    </td>

                                                    <td className="px-1 py-4 text-center">${math_round(v.price)}</td>

                                                    <td className="px-1 py-4 text-center">
                                                        <div className="flex items-center justify-center">
                                                            <button
                                                                className="cart-decrement border border-primary bg-primary text-white hover:bg-transparent hover:text-primary rounded-full w-10 h-10 flex items-center justify-center"
                                                                onClick={() => dispatch(decrement(v.name))}
                                                            >
                                                                -
                                                            </button>

                                                            <p className="quantity text-center w-8">{v.quantity}</p>

                                                            <button
                                                                className="cart-increment border border-primary bg-primary text-white hover:bg-transparent hover:text-primary rounded-full w-10 h-10 flex items-center justify-center"
                                                                onClick={() => dispatch(increment(v.name))}
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    </td>

                                                    <td className="px-1 py-4 text-right">
                                                        ${math_round(v.price * v.quantity)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>

                                    <div className="px-1 flex flex-col lg:flex-row justify-between items-center mt-10">
                                        <div className="flex items-center">
                                            <input type="text" placeholder="Coupon code" className="border border-gray-300 rounded-l-full py-2 px-4 focus:outline-none" />
                                            <button className="bg-primary text-white border border-primary hover:bg-transparent hover:text-primary rounded-r-full py-2 px-4">
                                                Apply Coupon
                                            </button>
                                        </div>

                                        <div className="mt-4 lg:mt-0 flex space-x-2">
                                            <button onClick={() => dispatch(emptyCart([]))}
                                                className="bg-primary text-white border border-primary hover:bg-transparent hover:text-primary rounded-full py-2 px-4"

                                            >
                                                Empty Cart
                                            </button>

                                            <Link
                                                to="/"
                                                className="bg-primary text-white border border-primary hover:bg-transparent hover:text-primary rounded-full py-2 px-4"
                                            >
                                                Update Cart
                                            </Link>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        <div className="md:w-1/4">
                            <div className="bg-white rounded-lg shadow-md p-6">
                                <h2 className="text-lg font-semibold mb-4">Summary</h2>

                                <div className="flex justify-between mb-4">
                                    <p>Subtotal</p>
                                    <p>${math_round(subTotal)}</p>
                                </div>

                                <div className="flex justify-between mb-4">
                                    <p>Taxes</p>
                                    <p>${math_round(getTax(subTotal))}</p>
                                </div>

                                <div className="flex justify-between mb-4 pb-4 border-b border-gray-line">
                                    <p>Shipping</p>
                                    <p>${math_round(shipping)}</p>
                                </div>

                                <div className="flex justify-between mb-2">
                                    <p className="font-semibold">Total</p>
                                    <p className="font-semibold">${math_round(subTotal + getTax(subTotal) + shipping)}</p>
                                </div>

                                <a href="/checkout" className="bg-primary text-white border hover:border-primary hover:bg-transparent hover:text-primary py-2 px-4 rounded-full mt-4 w-full text-center block">
                                    Proceed to checkout
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
