"use client";
import React from "react";
import { motion } from "framer-motion";

const transition = {
    type: "spring" as const,
    mass: 0.5,
    damping: 11.5,
    stiffness: 100,
    restDelta: 0.001,
    restSpeed: 0.001,
};

export const MenuItem = ({
    setActive,
    active,
    item,
    children,
}: {
    setActive: (item: string | null) => void;
    active: string | null;
    item: string;
    children?: React.ReactNode;
}) => {
    return (
        <div onMouseEnter={() => setActive(item)} className="relative h-full flex items-center">
            <motion.p
                transition={{ duration: 0.3 }}
                className="cursor-pointer text-black hover:text-gray-600 font-medium"
            >
                {item}
            </motion.p>
            {active !== null && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.85, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={transition}
                    className="absolute top-[calc(100%)] left-1/2 transform -translate-x-1/2 pt-4"
                >
                    {active === item && (
                        <div className="bg-white backdrop-blur-sm rounded-2xl overflow-hidden border border-black/[0.1] shadow-xl">
                            <motion.div
                                layoutId="active" // layoutId ensures smooth animation
                                className="bg-white"
                            >
                                <motion.div
                                    layout // layout ensures smooth animation
                                    className="w-max h-full p-4"
                                >
                                    {children}
                                </motion.div>
                            </motion.div>
                        </div>
                    )}
                </motion.div>
            )}
        </div>
    );
};

export const Menu = ({
    setActive,
    children,
}: {
    setActive: (item: string | null) => void;
    children: React.ReactNode;
}) => {
    return (
        <nav
            onMouseLeave={() => setActive(null)} // resets the state
            className="relative rounded-full border border-transparent bg-white flex justify-center items-center px-8 py-4 "
        >
            {children}
        </nav>
    );
};

export const ProductItem = ({
    title,
    description,
    href,
    src,
}: {
    title: string;
    description: string;
    href: string;
    src: string;
}) => {
    return (
        <a href={href} className="flex space-x-4 group">
            <img
                src={src}
                width={140}
                height={70}
                alt={title}
                className="flex-shrink-0 rounded-md shadow-md group-hover:scale-105 transition-transform duration-200 object-cover h-[70px] w-[140px]"
            />
            <div>
                <h4 className="text-xl font-bold mb-1 text-black">
                    {title}
                </h4>
                <p className="text-neutral-700 text-sm max-w-[10rem] group-hover:text-black transition-colors">
                    {description}
                </p>
            </div>
        </a>
    );
};

export const HoveredLink = ({ children, ...rest }: any) => {
    return (
        <a
            {...rest}
            className="text-neutral-700 hover:text-black hover:font-medium transition-all"
        >
            {children}
        </a>
    );
};
