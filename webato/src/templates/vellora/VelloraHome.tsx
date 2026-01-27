import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MdShoppingBasket, MdAddShoppingCart, MdFastfood } from "react-icons/md";

import { Categories, mockFoodItems, showcaseData } from "./VelloraData";
import type { FoodItem } from "./VelloraData";

// Assets (imported here to export for Data if needed, or just used here)
import Avatar from "./img/avatar.png";
import Logo from "./img/chef1.png";
import BikeDelivery from "./img/delivery.png";
import HeroBg from "./img/hero-bg.png";


const Header = () => {
    return (
        <header className="fixed top-0 left-0 z-50 w-full p-3 px-4 md:p-6 md:px-16 bg-white/30 backdrop-blur-md shadow-sm transition-all duration-300">
            {/* Desktop & Tablet */}
            <div className="hidden md:flex w-full h-full items-center justify-between">
                <Link to={"/templates/vellora"} className="flex items-center gap-2">
                    <img src={Logo} className="w-10 object-cover" alt="logo" />
                    <p className="text-headingColor text-xl font-bold tracking-wide">Vellora</p>
                </Link>

                <div className="flex items-center gap-8">
                    <ul className="flex items-center gap-8 text-base text-textColor font-medium">
                        {['Home', 'Menu', 'About Us', 'Service'].map((item) => (
                            <li key={item} className="hover:text-headingColor hover:bg-gray-100 px-3 py-1 rounded-full transition-all duration-200 ease-in-out cursor-pointer">
                                {item}
                            </li>
                        ))}
                    </ul>

                    <div className="relative flex items-center justify-center cursor-pointer group">
                        <MdShoppingBasket className="text-textColor text-2xl group-hover:text-headingColor transition-colors" />
                        <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-cartNumBg flex items-center justify-center">
                            <p className="text-xs text-white font-semibold">2</p>
                        </div>
                    </div>

                    <div className="relative cursor-pointer group">
                        <motion.img whileTap={{ scale: 0.9 }} src={Avatar} className="w-10 h-10 min-w-[40px] shadow-lg rounded-full" alt="userprofile" />
                        {/* Dropdown */}
                        <div className="absolute top-12 right-0 w-44 bg-white shadow-xl rounded-xl flex flex-col py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                            <p className="px-4 py-2 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors text-textColor text-sm font-medium">Profile</p>
                            <p className="px-4 py-2 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-colors text-textColor text-sm font-medium">Logout</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile */}
            <div className="flex items-center justify-between md:hidden w-full h-full">
                <Link to={"/templates/vellora"} className="flex items-center gap-2">
                    <img src={Logo} className="w-8 object-cover" alt="logo" />
                    <p className="text-headingColor text-xl font-bold">Vellora</p>
                </Link>
                <div className="flex items-center gap-4">
                    <div className="relative flex items-center justify-center">
                        <MdShoppingBasket className="text-textColor text-2xl" />
                        <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-cartNumBg flex items-center justify-center">
                            <p className="text-[10px] text-white font-semibold">2</p>
                        </div>
                    </div>
                    <img src={Avatar} className="w-8 h-8 rounded-full shadow-md" alt="userprofile" />
                </div>
            </div>
        </header>
    );
};

const Showcase = () => {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full min-h-[85vh] pt-24 md:pt-0" id="home">
            <div className="py-2 flex-1 flex flex-col items-start justify-center gap-6">
                <div className="flex items-center gap-2 justify-center bg-orange-50 px-4 py-2 rounded-full shadow-sm ring-1 ring-orange-200">
                    <p className="text-base text-orange-600 font-bold">Bike Delivery</p>
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-white shadow-md p-1">
                        <img src={BikeDelivery} alt="delivery" className="w-full h-full object-contain" />
                    </div>
                </div>

                <p className="text-[2.5rem] lg:text-[4.5rem] font-extrabold tracking-tight leading-tight text-headingColor">
                    The Fastest Delivery in <span className="text-orange-600">Toronto</span>
                </p>

                <p className="text-base text-textColor md:w-[85%] leading-relaxed">
                    Craving something delicious? We verify every chef and deliver fresh, hot meals straight to your doorstep. Experience the taste of quality.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-br from-orange-500 to-orange-600 w-full md:w-auto px-8 py-3 rounded-xl shadow-lg hover:shadow-orange-200 text-white font-semibold tracking-wide transition-all"
                >
                    Order Now
                </motion.button>
            </div>

            <div className="py-2 flex-1 flex items-center relative min-h-[400px]">
                {/* Background Hero Image */}
                <img
                    src={HeroBg}
                    alt="hero-bg"
                    className="ml-auto h-[400px] lg:h-[600px] w-full lg:w-auto object-contain absolute right-0 top-0 lg:-top-10 opacity-30 md:opacity-100 -z-10"
                />

                {/* Cards Grid */}
                <div className="w-full h-full flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-6 lg:gap-10 z-10">
                        {showcaseData && showcaseData.map((n) => (
                            <motion.div
                                key={n.id}
                                className="bg-white/60 backdrop-blur-xl border border-white/50 p-4 rounded-3xl flex flex-col items-center justify-center text-center shadow-xl w-36 md:w-44"
                                whileHover={{ y: -5 }}
                            >
                                <img src={n.imgSrc} className="w-24 md:w-32 -mt-12 mb-2 drop-shadow-2xl" alt={n.title} />
                                <p className="text-base lg:text-lg font-bold text-headingColor">{n.title}</p>
                                <p className="text-xs text-gray-500 my-2 font-medium">{n.desc}</p>
                                <p className="text-sm font-bold text-headingColor flex items-center gap-1">
                                    <span className="text-xs text-red-600">$</span> {n.price}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const SingleFoodItem = ({ item }: { item: FoodItem }) => {
    const { title, price, imageURL, description } = item;
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="w-full md:w-[300px] bg-cardOverlay backdrop-blur-md rounded-2xl p-4 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-between"
        >
            <div className="w-full flex items-center justify-between">
                <motion.img
                    whileHover={{ scale: 1.1 }}
                    src={imageURL}
                    alt={title}
                    className="w-32 h-32 object-contain -mt-8 drop-shadow-xl"
                />
                <motion.div
                    whileTap={{ scale: 0.8 }}
                    className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center cursor-pointer shadow-lg hover:bg-red-700 transition-colors"
                >
                    <MdAddShoppingCart className="text-white text-xl" />
                </motion.div>
            </div>

            <div className="mt-4 flex flex-col gap-1 items-end">
                <p className="text-lg font-bold text-headingColor text-right leading-tight">{title}</p>
                <p className="text-sm text-gray-500 text-right">{description?.slice(0, 30)}...</p>
                <div className="flex items-center gap-1 mt-2">
                    <span className="text-sm text-red-600 font-semibold">$</span>
                    <span className="text-lg text-headingColor font-bold">{price}</span>
                </div>
            </div>
        </motion.div>
    );
};

const Menu = () => {
    const [filter, setFilter] = useState("all");
    const items = mockFoodItems;

    return (
        <section className="w-full my-12" id="menu">
            <div className="w-full flex flex-col items-center justify-center mb-10">
                <p className="text-2xl lg:text-3xl font-bold text-headingColor capitalize relative pb-2">
                    Our Hot Dishes
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-tr from-orange-400 to-orange-600 rounded-full"></span>
                </p>
                <p className="mt-4 text-center text-gray-500 max-w-lg">Check out our recommended dishes of the day, freshly prepared.</p>
            </div>

            {/* Filter Pills */}
            <div className="w-full flex items-center justify-start lg:justify-center gap-3 overflow-x-auto scrollbar-hide py-4 px-2">
                <motion.div
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFilter("all")}
                    className={`group px-6 py-2 rounded-full cursor-pointer shadow-sm border transition-all duration-200 flex items-center gap-2 whitespace-nowrap
                        ${filter === "all" ? "bg-red-600 border-red-600" : "bg-white border-gray-200 hover:border-red-600"}
                    `}
                >
                    <MdFastfood className={`${filter === "all" ? "text-white" : "text-textColor group-hover:text-red-600"} text-lg`} />
                    <p className={`text-sm font-semibold ${filter === "all" ? "text-white" : "text-textColor group-hover:text-red-600"}`}>All</p>
                </motion.div>

                {Categories.map((category) => (
                    <motion.div
                        key={category.id}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilter(category.urlParam)}
                        className={`group px-6 py-2 rounded-full cursor-pointer shadow-sm border transition-all duration-200 flex items-center gap-2 whitespace-nowrap
                            ${filter === category.urlParam ? "bg-red-600 border-red-600" : "bg-white border-gray-200 hover:border-red-600"}
                        `}
                    >
                        <div className={`w-6 h-6 rounded-full ${filter === category.urlParam ? "bg-white text-red-600" : "bg-gray-100 text-textColor"} group-hover:bg-red-100 flex items-center justify-center`}>
                            <category.icon className="text-sm" />
                        </div>
                        <p className={`text-sm font-semibold ${filter === category.urlParam ? "text-white" : "text-textColor group-hover:text-red-600"}`}>{category.name}</p>
                    </motion.div>
                ))}
            </div>

            {/* Grid */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 my-10 px-4">
                {items.filter(n => filter === "all" ? true : n.category.toLowerCase() === filter.toLowerCase()).map((item) => (
                    <div key={item.id} className="flex justify-center">
                        <SingleFoodItem item={item} />
                    </div>
                ))}
            </div>
            {items.filter(n => filter === "all" ? true : n.category.toLowerCase() === filter.toLowerCase()).length === 0 && (
                <div className="w-full flex flex-col items-center justify-center p-10">
                    <p className="text-xl text-gray-500 font-semibold">No items found currently.</p>
                </div>
            )}
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="w-full p-8 bg-white border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <img src={Logo} className="w-8" alt="logo" />
                <p className="text-headingColor text-lg font-bold">Vellora</p>
            </div>
            <p className="text-sm text-gray-500 text-center">© 2025 Vellora. Made with Webato.</p>
            <div className="flex gap-4">
                <p className="text-sm text-gray-500 cursor-pointer hover:text-headingColor">Privacy Policy</p>
                <p className="text-sm text-gray-500 cursor-pointer hover:text-headingColor">Terms of Service</p>
            </div>
        </footer>
    )
}

const VelloraHome = () => {
    return (
        <div className="w-full min-h-screen flex flex-col bg-slate-50 font-sans overflow-x-hidden">
            <Header />
            <main className="mt-16 md:mt-24 px-4 md:px-16 w-full flex-grow">
                <Showcase />
                <Menu />
            </main>
            <Footer />
        </div>
    );
};

export default VelloraHome;
