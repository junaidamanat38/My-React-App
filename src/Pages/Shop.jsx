import { Link, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./CartSlice";

export default function Shop() {
    let dispatch = useDispatch();
    const cartProducts = useSelector(state => state.cartStore.cartProducts);
    const [searchParams, setSearchParams] = useSearchParams();

    let [fly, setfly] = useState([]);
    let [activePage, setactivePage] = useState(1);
    let [totalPages, setTotalPages] = useState(1);

    let perPage = 6;

    function toggleC(cat) {
        if (fly.includes(cat)) {
            setfly(fly.filter(c => c !== cat));
        } else {
            setfly([...fly, cat]);
        }
        setactivePage(1);
    }

    // Filtered products
    let Spical = fly.length === 0
        ? cartProducts
        : cartProducts.filter(p =>
            fly.includes(p.category) || fly.includes(p.size) || fly.includes(p.color) || fly.includes(p.brand) ||
            fly.includes(p.rating)
        );

    // Pagination
    useEffect(() => {
        let currentPage = parseInt(searchParams.get('k')) || 1;

        let total = Math.ceil(Spical.length / perPage);
        if (currentPage < 1) currentPage = 1;
        if (currentPage > total) currentPage = total;

        setactivePage(currentPage);
        setTotalPages(total);
    }, [searchParams, Spical.length]);

    return (
        <>
            <section id="shop">
                <div className="container mx-auto">
                    {/* Top Filter */}
                    <div className="flex flex-col md:flex-row justify-between items-center py-4">
                        <div className="flex items-center space-x-4">
                            <button className="bg-primary text-white hover:bg-transparent hover:text-primary border hover:border-primary py-2 px-4 rounded-full focus:outline-none">
                                Show On Sale
                            </button>
                            <button className="bg-primary text-white hover:bg-transparent hover:text-primary border hover:border-primary py-2 px-4 rounded-full focus:outline-none">
                                List View
                            </button>
                            <button className="bg-primary text-white hover:bg-transparent hover:text-primary border hover:border-primary py-2 px-4 rounded-full focus:outline-none">
                                Grid View
                            </button>
                        </div>
                        <div className="flex mt-5 md:mt-0 space-x-4">
                            <div className="relative">
                                <select className="block appearance-none w-full bg-white border hover:border-primary px-4 py-2 pr-8 rounded-full shadow leading-tight focus:outline-none focus:shadow-outline">
                                    <option>Sort by Latest</option>
                                    <option>Sort by Popularity</option>
                                    <option>Sort by A-Z</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center px-2">
                                    <img  className="h-4 w-4" src="/images/filter-down-arrow.svg" alt="filter arrow" />
                                    <img  className="h-4 w-4 hidden" src="/assets/images/filter-up-arrow.svg" alt="filter arrow" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Filter Toggle Button for Mobile */}
                    <div className="block md:hidden text-center mb-4">
                        <button className="bg-primary text-white py-2 px-4 rounded-full focus:outline-none">
                            Show Filters
                        </button>
                    </div>

                    <div className="flex flex-col md:flex-row">
                        {/* Filters */}
                        <div  className="w-full md:w-1/4 p-4 hidden md:block">
                            {/* Category Filter */}
                            <div className="mb-6 pb-8 border-b border-gray-line">
                                <h3 className="text-lg font-semibold mb-6">Category</h3>
                                <div className="space-y-2">
                                    {["T-Shirt", "Hoodies", "Accessories"].map(category => (
                                        <label className="flex items-center" key={category}>
                                            <input type="checkbox" className="form-checkbox custom-checkbox" onChange={() => toggleC(category)} />
                                            <span className="ml-2">{category}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Size Filter */}
                            <div className="mb-6 pb-8 border-b border-gray-line">
                                <h3 className="text-lg font-semibold mb-6">Size</h3>
                                <div className="space-y-2">
                                    {['Medium', 'Large', 'Small'].map(size => (
                                        <label className="flex items-center" key={size}>
                                            <input type="checkbox" className="form-checkbox custom-checkbox" onChange={() => toggleC(size)} />
                                            <span className="ml-2">{size}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Color Filter */}
                            <div className="mb-6 pb-8 border-b border-gray-line">
                                <h3 className="text-lg font-semibold mb-6">Color</h3>
                                <div className="space-y-2">
                                    {['White', 'Yellow', 'Black'].map(color => (
                                        <label className="flex items-center custom-color-checkbox" key={color}>
                                            <input type="checkbox" className="form-checkbox custom-checkbox" onChange={() => toggleC(color)} />
                                            <span className="ml-2">{color}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Brand Filter */}
                            <div className="mb-6 pb-8 border-b border-gray-line">
                                <h3 className="text-lg font-semibold mb-6">Brand</h3>
                                <div className="space-y-2">
                                    {['Nike', 'Adidas', 'Puma'].map(brand => (
                                        <label className="flex items-center" key={brand}>
                                            <input type="checkbox" className="form-checkbox custom-checkbox" onChange={() => toggleC(brand)} />
                                            <span className="ml-2">{brand}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Rating Filter */}
                            <div className="mb-6">
                                <h3 className="text-lg font-semibold mb-6">Rating</h3>
                                <div className="space-y-2">
                                    {[5, 4, 3].map(rating => (
                                        <label className="flex items-center" key={rating}>
                                            <input
                                                type="checkbox"
                                                className="form-checkbox custom-checkbox"
                                                onChange={() => toggleC(rating)}
                                            />
                                            <span className="ml-2">
                                                {"★".repeat(rating)}
                                            </span>
                                        </label>
                                    ))}

                                </div>
                            </div>
                        </div>

                        {/* Products List */}
                        <div className="w-full md:w-3/4 p-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {Spical.slice((activePage - 1) * perPage, activePage * perPage).map((product, i) => (
                                    <div key={i} className="bg-white p-4 rounded-lg shadow text-center">
                                        <Link to="#">
                                            <img src={product.image} alt={product.name} className="w-full object-cover mb-4 rounded-lg" />
                                        </Link>
                                        <Link to={'/single-product/' + i} className="text-lg font-semibold mb-2">
                                            {product.name}
                                        </Link>
                                        <p className="my-2">Men</p>
                                        <div className="flex items-center mb-4 ml-[70px]">
                                            <span className="text-lg font-bold text-primary">${product.price}</span>
                                            <span className="text-sm line-through ml-2">$24.99</span>
                                        </div>
                                        <button onClick={() => dispatch(addToCart(product))}
                                            className="bg-primary border border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary font-semibold py-2 px-4 rounded-full w-full">
                                            Add to Cart
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            <div className="flex justify-center mt-8">
                                <ul className="inline-flex space-x-2">
                                    <li>
                                        <a href={`?k=${activePage - 1}`}
                                            className={`w-10 h-10 flex items-center justify-center rounded-full ${activePage <= 1 ? 'cursor-not-allowed' : ''}`}
                                            onClick={e => {
                                                e.preventDefault();
                                                if (activePage > 1) setSearchParams({ k: activePage - 1 });
                                            }}>Prev</a>
                                    </li>

                                    {[...Array(totalPages)].map((_, index) => (
                                        <li key={index}>
                                            <a href={`?k=${index + 1}`}
                                                className={`w-10 h-10 flex items-center justify-center rounded-full ${activePage === index + 1 ? 'bg-primary text-white' : 'hover:bg-primary hover:text-white'}`}
                                                onClick={e => {
                                                    e.preventDefault();
                                                    setSearchParams({ k: index + 1 });
                                                }}>{index + 1}</a>
                                        </li>
                                    ))}

                                    <li>
                                        <a href={`?k=${activePage + 1}`}
                                            className={`w-10 h-10 flex items-center justify-center rounded-full ${activePage >= totalPages ? 'cursor-not-allowed' : ''}`}
                                            onClick={e => {
                                                e.preventDefault();
                                                if (activePage < totalPages) setSearchParams({ k: activePage + 1 });
                                            }}>Next</a>
                                    </li>

                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Shop category description */}
            <section className="py-8">
                <div className="container mx-auto">
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold mb-4">Shirts Category</h2>
                        <p className="mb-4">
                            Discover our wide range of shirts, perfect for any occasion. Whether you're looking for something
                            casual
                            or formal, we have the perfect shirt for you. Our collection includes a variety of styles, colors,
                            and
                            sizes to suit everyone's taste.
                        </p>
                        <p>
                            Browse through our selection and find your new favorite shirt today. All our shirts are made from
                            high-quality materials and are designed to provide both comfort and style. Shop now and elevate your
                            wardrobe with our premium shirts.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}
