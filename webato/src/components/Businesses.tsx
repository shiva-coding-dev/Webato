import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Utensils, GraduationCap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useNavigate } from "react-router-dom";

function Businesses() {
    const [hovered, setHovered] = useState<"restaurants" | "education" | "hotels" | null>(null);
    const navigate = useNavigate();

    const getFlexValue = (section: "restaurants" | "education" | "hotels") => {
        if (!hovered) return 1; // Default: 33% each

        if (hovered === section) return 2; // Hovered section takes 50% (2/4)
        return 1; // Other sections take 25% (1/4)
    };

    return (
        <section className="w-full h-[600px] flex flex-col md:flex-row overflow-hidden border-b border-black/10">
            {/* Restaurants Section */}
            <motion.div
                className="relative h-1/3 md:h-full flex flex-col justify-center items-center overflow-hidden cursor-pointer border-b md:border-b-0 md:border-r border-black/10 bg-transparent group"
                onHoverStart={() => setHovered("restaurants")}
                onHoverEnd={() => setHovered(null)}
                animate={{ flex: getFlexValue("restaurants") }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                onClick={() => navigate("/restaurants")}
            >
                <div className="absolute inset-0 bg-orange-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center px-4 w-full">
                    <motion.div
                        className="mb-6 p-4 rounded-full bg-orange-100/50 text-orange-600"
                        animate={{ scale: hovered === "restaurants" ? 1.1 : 1 }}
                    >
                        <Utensils className="w-6 h-6 md:w-8 md:h-8" />
                    </motion.div>

                    <h2 className="text-2xl md:text-4xl font-bold text-black mb-3 tracking-tight">
                        Restaurants
                    </h2>

                    {/* Content that only shows/expands fully on hover or if enough space */}
                    <motion.div
                        animate={{
                            opacity: hovered === "restaurants" ? 1 : 0.7,
                            height: "auto"
                        }}
                        className="flex flex-col items-center"
                    >
                        <p className="max-w-xs text-gray-500 mb-6 text-sm md:text-lg hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            Tasty designs for menus & reservations.
                        </p>

                        <Button
                            className="bg-black text-white hover:bg-gray-800 rounded-full md:px-8 md:py-6 group-hover:scale-105 transition-transform duration-300"
                        >
                            View All Templates <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </motion.div>
                </div>
            </motion.div>

            {/* Education Section */}
            <motion.div
                className="relative h-1/3 md:h-full flex flex-col justify-center items-center overflow-hidden cursor-pointer border-b md:border-b-0 md:border-r border-black/10 bg-gray-50/50 group"
                onHoverStart={() => setHovered("education")}
                onHoverEnd={() => setHovered(null)}
                animate={{ flex: getFlexValue("education") }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
            >
                <div className="absolute inset-0 bg-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center px-4 w-full">
                    <motion.div
                        className="mb-6 p-4 rounded-full bg-blue-100/50 text-blue-600"
                        animate={{ scale: hovered === "education" ? 1.1 : 1 }}
                    >
                        <GraduationCap className="w-6 h-6 md:w-8 md:h-8" />
                    </motion.div>

                    <h2 className="text-2xl md:text-4xl font-bold text-black mb-3 tracking-tight">
                        Education
                    </h2>

                    <motion.div
                        animate={{
                            opacity: hovered === "education" ? 1 : 0.7,
                            height: "auto"
                        }}
                        className="flex flex-col items-center"
                    >
                        <p className="max-w-xs text-gray-500 mb-6 text-sm md:text-lg hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            LMS & websites for schools and coaching.
                        </p>

                        <Button
                            className="bg-white text-black border-2 border-black hover:bg-black hover:text-white rounded-full md:px-8 md:py-6 group-hover:scale-105 transition-all duration-300"
                        >
                            View <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </motion.div>
                </div>
            </motion.div>

            {/* Hotels Section */}
            <motion.div
                className="relative h-1/3 md:h-full flex flex-col justify-center items-center overflow-hidden cursor-pointer bg-transparent group"
                onHoverStart={() => setHovered("hotels")}
                onHoverEnd={() => setHovered(null)}
                animate={{ flex: getFlexValue("hotels") }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                onClick={() => navigate("/hotels")}
            >
                <div className="absolute inset-0 bg-green-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center px-4 w-full">
                    <motion.div
                        className="mb-6 p-4 rounded-full bg-green-100/50 text-green-600"
                        animate={{ scale: hovered === "hotels" ? 1.1 : 1 }}
                    >
                        <Globe className="w-6 h-6 md:w-8 md:h-8" />
                    </motion.div>

                    <h2 className="text-2xl md:text-4xl font-bold text-black mb-3 tracking-tight">
                        Hotels
                    </h2>

                    <motion.div
                        animate={{
                            opacity: hovered === "hotels" ? 1 : 0.7,
                            height: "auto"
                        }}
                        className="flex flex-col items-center"
                    >
                        <p className="max-w-xs text-gray-500 mb-6 text-sm md:text-lg hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            Booking engines & luxury stays.
                        </p>

                        <Button
                            className="bg-black text-white hover:bg-gray-800 rounded-full md:px-8 md:py-6 group-hover:scale-105 transition-transform duration-300"
                        >
                            Check In <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}

export { Businesses };
