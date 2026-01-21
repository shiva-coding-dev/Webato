import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const restaurantTemplates = [
    { id: 1, title: "Bistro Modern", category: "Fine Dining", color: "bg-orange-50" },
    { id: 2, title: "Urban Café", category: "Coffee Shop", color: "bg-blue-50" },
    { id: 3, title: "Spice Route", category: "Ethnic Cuisine", color: "bg-red-50" },
    { id: 4, title: "Green Bowl", category: "Healthy Fast Food", color: "bg-green-50" },
    { id: 5, title: "Sushi Zen", category: "Japanese", color: "bg-stone-50" },
    { id: 6, title: "Bella Pasta", category: "Italian", color: "bg-yellow-50" },
];

function RestaurantCarousel() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <div className="w-full bg-gray-50 py-24" ref={ref}>
            <div className="container mx-auto px-4">
                <motion.div
                    className="mb-12 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                        Restaurant Templates
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Stunning, mobile-responsive designs tailored for the food industry.
                        Preview our top-performing layouts.
                    </p>
                </motion.div>

                <div className="mx-auto max-w-5xl px-12">
                    <Carousel
                        opts={{
                            align: "start",
                            loop: true,
                        }}
                        className="w-full"
                    >
                        <CarouselContent>
                            {restaurantTemplates.map((template) => (
                                <CarouselItem key={template.id} className="md:basis-1/2 lg:basis-1/3 pl-4">
                                    <div className="p-1">
                                        <div className={`aspect-[3/4] rounded-xl relative overflow-hidden group cursor-pointer border border-black/5 shadow-sm hover:shadow-md transition-all duration-300 ${template.color}`}>
                                            <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-40 transition-opacity">
                                                <span className="text-4xl font-serif italic text-gray-400">Preview</span>
                                            </div>
                                            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                                                <p className="text-xs font-bold text-white/90 uppercase tracking-widest mb-1">{template.category}</p>
                                                <h3 className="text-xl font-bold text-white">{template.title}</h3>
                                            </div>
                                        </div>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                    </Carousel>
                </div>
            </div>
        </div>
    );
}

export { RestaurantCarousel };
