import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MdShoppingBasket, MdAddShoppingCart, MdFastfood } from "react-icons/md";
import { BiRestaurant } from "react-icons/bi";

import { Categories, mockFoodItems, showcaseData } from "./TexoraData";
import type { FoodItem } from "./TexoraData";

// Assets (imported here to export for Data if needed, or just used here)
import Avatar from "./img/avatar.png";
import Logo from "./img/chef1.png";
import BikeDelivery from "./img/delivery.png";
import HeroBg from "./img/hero-bg.png";


const Header = () => {
    return (
        <header className="fixed z-50 w-screen p-3 px-4 md:p-6 md:px-16 bg-cardOverlay backdrop-blur-md">
            <div className="hidden md:flex w-full h-full items-center justify-between">
                <Link to={"/templates/texora"} className="flex items-center gap-2">
                    <img src={Logo} className="w-8 object-cover" alt="logo" />
                    <p className="text-headingColor text-xl font-bold">Texora</p>
                </Link>
                <div className="flex items-center gap-8">
                    <ul className="flex items-center gap-8 text-base text-textColor cursor-pointer">
                        <li className="hover:text-headingColor duration-100 transition-all ease-in-out cursor-pointer">Home</li>
                        <li className="hover:text-headingColor duration-100 transition-all ease-in-out cursor-pointer">Menu</li>
                        <li className="hover:text-headingColor duration-100 transition-all ease-in-out cursor-pointer">About Us</li>
                        <li className="hover:text-headingColor duration-100 transition-all ease-in-out cursor-pointer">Service</li>
                    </ul>
                    <div className="relative flex items-center justify-center">
                        <MdShoppingBasket className="text-textColor text-2xl cursor-pointer" />
                        <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-cartNumBg flex items-center justify-center">
                            <p className="text-xs text-white font-semibold">2</p>
                        </div>
                    </div>
                    <div className="relative cursor-pointer group">
                        <motion.img whileTap={{ scale: 0.6 }} src={Avatar} className="w-10 min-w-[40px] h-10 min-h-[40px] drop-shadow-xl cursor-pointer rounded-full" alt="userprofile" />
                        <div className="absolute top-12 right-0 w-40 bg-gray-50 shadow-xl rounded-lg flex flex-col py-2 hidden group-hover:flex">
                            <p className="px-4 py-2 flex items-center gap-3 cursor-pointer hover:bg-slate-100 transition-all duration-100 ease-in-out text-textColor text-base">Profile</p>
                            <p className="px-4 py-2 flex items-center gap-3 cursor-pointer hover:bg-slate-100 transition-all duration-100 ease-in-out text-textColor text-base">Logout</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Mobile Simple */}
            <div className="flex items-center justify-between md:hidden w-full h-full">
                <Link to={"/templates/texora"} className="flex items-center gap-2">
                    <img src={Logo} className="w-8 object-cover" alt="logo" />
                    <p className="text-headingColor text-xl font-bold">Texora</p>
                </Link>
                <img src={Avatar} className="w-10 min-w-[40px] h-10 min-h-[40px] drop-shadow-xl cursor-pointer rounded-full" alt="userprofile" />
            </div>
        </header>
    );
};

const Showcase = () => {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-2 w-full" id="home">
            <div className="py-2 flex-1 flex flex-col items-start justify-center gap-3">
                <div className="flex items-center gap-2 justify-center bg-orange-100 px-4 py-1 rounded-full">
                    <p className="text-base text-orange-500 font-bold">Bike Delivery</p>
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-white drop-shadow-xl">
                        <img src={BikeDelivery} alt="delivery" className="w-full h-full object-contain" />
                    </div>
                </div>
                <p className="text-[2rem] lg:text-[4rem] font-bold tracking-wide text-headingColor">
                    The Fastest Food Delivery in <span className="text-orange-600 text-[2.5rem] lg:text-[4.6rem]"> Toronto </span>
                </p>
                <p className="text-base text-textColor text-center md:text-left md:w-[80%]">
                    Experience the best food delivery service with a wide variety of dishes to choose from. Fresh, hot, and delicious!
                </p>
                <motion.button whileHover={{ scale: 1.1 }} className="bg-gradient-to-br from-orange-400 to-orange-500 w-full md:w-auto px-4 py-2 rounded-lg hover:shadow-lg transition-all ease-in-out duration-100 text-white">
                    Order Now
                </motion.button>
            </div>
            <div className="py-2 flex-1 flex items-center relative">
                <img src={HeroBg} alt="" className="ml-auto lg:h-[550px] h-[420px] w-full lg:w-auto" />
                <div className="w-full h-full absolute top-0 left-0 flex items-center justify-center lg:px-32  py-4 gap-4 flex-wrap">
                    {showcaseData && showcaseData.map((n) => (
                        <div key={n.id} className="  lg:w-190  p-4 bg-cardOverlay backdrop-blur-md rounded-3xl flex flex-col items-center justify-center drop-shadow-lg">
                            <img src={n.imgSrc} className="w-20 lg:w-40 -mt-10 lg:-mt-20 " alt="I1" />
                            <p className="text-base lg:text-xl font-semibold text-textColor mt-2 lg:mt-4">{n.title}</p>
                            <p className="text-[12px] lg:text-sm text-lighttextGray font-semibold my-1 lg:my-3">{n.desc}</p>
                            <p className="text-sm font-semibold text-headingColor"><span className="text-xs text-red-600">₵</span> {n.price}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const SingleFoodItem = ({ item }: { item: FoodItem }) => {
    const { title, price, imageURL, description } = item;
    return (
        <motion.div whileTap={{ rotate: [0, -1, 1, -1, 0] }} className="w-[275px] min-w-[275px] md:w-[300px] md:min-w-[300px] my-12 h-auto bg-cardOverlay rounded-lg p-2 px-3 backdrop-blur-lg hover:drop-shadow-sm cursor-pointer">
            <div className="w-full flex items-center justify-between">
                <motion.img whileHover={{ scale: 1.2 }} whileTap={{ scale: 1.1 }} className="w-40 h-40 md:w-48 md:h-40 -mt-8 object-contain cursor-pointer" alt={description} src={imageURL} />
                <motion.div whileTap={{ scale: 1.1 }} whileHover={{ scale: 1.2 }} className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-red-600 flex items-center justify-center cursor-pointer" onClick={() => alert(`Added ${title} to Cart`)}>
                    <MdAddShoppingCart className="text-white md:text-xl" />
                </motion.div>
            </div>
            <div className="w-full flex items-end justify-end flex-col">
                <p className="text-textColor font-semi-bold text-lg">{title}</p>
                <p className="mt-1 text-sm text-gray-500">{description} </p>
                <div className="flex items-center justify-between gap-8 ">
                    <p className="text-base text-headingColor font-semibold"><span className="text-sm text-red-600">₵</span> {price}</p>
                </div>
            </div>
        </motion.div>
    );
};

const Menu = () => {
    const [filter, setFilter] = useState("all");
    const items = mockFoodItems;

    return (
        <section className="w-full my-5" id="menu">
            <div className="w-full flex items-center justify-center">
                <p className="text-2xl font-semibold capitalize text-headingColor relative before:absolute before:rounded-lg before:content before:w-16 before:h-1 before:-bottom-2 before:left-0 before:bg-gradient-to-tr from-orange-400 to-orange-600 transition-all ease-in-out duration-100 mr-auto">
                    Our Hot Dishes
                </p>
            </div>
            {/* Filters */}
            <div className="w-full py-10 flex items-center justify-start lg:justify-center  h-auto gap-4 md:gap-8  px-2  overflow-x-scroll scrollbar-hidden  scroll-smooth">
                <motion.div whileTap={{ scale: 0.75 }} onClick={() => setFilter("all")} className={`group ${filter === "all" ? "bg-cartNumBg" : "bg-card"} w-24 min-w-[94px] h-28 cursor-pointer rounded-lg drop-shadow-xl flex flex-col gap-3 items-center justify-center hover:bg-cartNumBg `}>
                    <div className={`w-10 h-10 rounded-full shadow-lg ${filter === "all" ? "bg-white" : "bg-cartNumBg"} group-hover:bg-white flex items-center justify-center`}>
                        <BiRestaurant className={`${filter === "all" ? "text-textColor" : "text-white"} group-hover:text-textColor text-lg`} />
                    </div>
                    <p className={`text-sm ${filter === "all" ? "text-white" : "text-textColor"} group-hover:text-white`}>Menu</p>
                </motion.div>
                {Categories.map((category) => (
                    <motion.div key={category.id} whileTap={{ scale: 0.75 }} onClick={() => setFilter(category.urlParam)} className={`group ${filter === category.urlParam ? "bg-cartNumBg" : "bg-card"} w-24 min-w-[94px] h-28 cursor-pointer rounded-lg drop-shadow-xl flex flex-col gap-3 items-center justify-center hover:bg-cartNumBg `}>
                        <div className={`w-10 h-10 rounded-full shadow-lg ${filter === category.urlParam ? "bg-white" : "bg-cartNumBg"} group-hover:bg-white flex items-center justify-center`}>
                            {/* Icon Placeholder or generic */}
                            <MdFastfood className={`${filter === category.urlParam ? "text-textColor" : "text-white"} group-hover:text-textColor text-lg`} />
                        </div>
                        <p className={`text-sm ${filter === category.urlParam ? "text-white" : "text-textColor"} group-hover:text-white`}>{category.name}</p>
                    </motion.div>
                ))}
            </div>

            {/* Grid */}
            <div className="w-full my-12 flex items-center justify-center min-h-[200px] gap-4 px-2 flex-wrap">
                {items.filter(n => filter === "all" ? true : n.category.toLowerCase() === filter.toLowerCase()).map((item) => (
                    <SingleFoodItem key={item.id} item={item} />
                ))}
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="p-4 bg-primary sm:p-6 w-full flex items-center justify-center">
            <p className="text-sm text-gray-500 text-center dark:text-gray-400">© 2025 Texora™. All Rights Reserved.</p>
        </footer>
    )
}

const TexoraHome = () => {
    return (
        <div className="w-full h-auto flex flex-col bg-primary font-sans">
            <Header />
            <main className="mt-14 md:mt-20 px-4 md:px-16 py-4 w-full">
                <Showcase />
                <Menu />
            </main>
            <Footer />
        </div>
    );
};

export default TexoraHome;
