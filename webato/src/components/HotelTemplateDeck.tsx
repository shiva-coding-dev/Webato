import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

interface Template {
    id: string | number;
    title: string;
    category: string;
    image: string;
    description?: string;
    price?: string;
    rating?: number;
    link?: string;
    isReal?: boolean;
}

const templates: Template[] = [
    {
        id: "luxoria",
        title: "Luxoria",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
        description: "Luxury resort template with elegant typography and spacious layout.",
        price: "$49",
        category: "Resort",
        rating: 5,
        link: "/templates/luxoria",
        isReal: true
    },
    {
        id: "urban-stay",
        title: "Urban Stay",
        image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80",
        description: "Modern, city-centric template for business hotels and urban lofts.",
        price: "$59",
        category: "City Hotel",
        rating: 4.8,
        link: "/templates/urban-stay",
        isReal: true
    },
    {
        id: "coastal",
        title: "Coastal",
        image: "https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
        description: "Breezy, seaside template perfect for beach houses and vacation rentals.",
        price: "$39",
        category: "Vacation",
        rating: 4.6,
        link: "#",
        isReal: false
    },
    {
        id: "oasis",
        title: "Oasis",
        category: "Spa & Wellness",
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2849&auto=format&fit=crop",
        description: "A serene template for spa resorts and wellness retreats.",
        price: "$45",
        rating: 4.7,
        isReal: false
    },
    {
        id: "nimbus",
        title: "Nimbus",
        category: "Modern Suites",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2774&auto=format&fit=crop",
        description: "Sleek and contemporary suites for the modern traveler.",
        price: "$55",
        rating: 4.5,
        isReal: false
    },
    {
        id: "haven",
        title: "Haven",
        category: "Eco Lodge",
        image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=2948&auto=format&fit=crop",
        description: "Sustainable and eco-friendly lodges nestled in nature.",
        price: "$42",
        rating: 4.9,
        isReal: false
    },
];

function HotelTemplateDeck() {
    const navigate = useNavigate();

    return (
        <div className="w-full bg-transparent py-24" id="hotel-templates">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-black mb-6">
                        Featured Hotel Templates
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
                        Stunning, high-converting designs for hotels, resorts, and stays.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {templates.map((template) => (
                        <motion.div
                            key={template.id}
                            className="group relative aspect-[16/9] overflow-hidden rounded-3xl bg-white shadow-xl cursor-pointer"
                            whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            onClick={() => {
                                if (template.link) {
                                    navigate(template.link);
                                }
                            }}
                        >
                            {/* Image Background */}
                            <div className="absolute inset-0">
                                <img
                                    src={template.image}
                                    alt={template.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                            </div>

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium text-white mb-3 w-fit border border-white/10">
                                    {template.category}
                                </span>

                                <div className="flex justify-between items-end">
                                    <div>
                                        <h3 className="text-3xl font-bold text-white mb-1 group-hover:text-gray-200 transition-colors">
                                            {template.title}
                                        </h3>
                                        {template.isReal ? (
                                            <span className="text-sm text-green-400 font-medium">Live Demo Available</span>
                                        ) : (
                                            <span className="text-sm text-gray-400">Coming Soon</span>
                                        )}
                                    </div>

                                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        <ArrowUpRight className="w-5 h-5" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export { HotelTemplateDeck };
