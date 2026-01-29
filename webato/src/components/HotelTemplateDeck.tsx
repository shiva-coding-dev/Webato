import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

interface Template {
    id: number;
    title: string;
    category: string;
    image: string;
    link?: string;
    isReal?: boolean;
}

const templates: Template[] = [
    {
        id: 1,
        title: "Luxoria",
        category: "Luxury Resort",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2940&auto=format&fit=crop",
        link: "/templates/luxoria",
        isReal: true
    },
    {
        id: 2,
        title: "Urban Stay",
        category: "City Hotel",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2940&auto=format&fit=crop",
        isReal: false
    },
    {
        id: 3,
        title: "Vista",
        category: "Boutique",
        image: "https://images.unsplash.com/photo-1571896349842-68cfd4f9d426?q=80&w=2940&auto=format&fit=crop",
        isReal: false
    },
    {
        id: 4,
        title: "Oasis",
        category: "Spa & Wellness",
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2849&auto=format&fit=crop",
        isReal: false
    },
    {
        id: 5,
        title: "Nimbus",
        category: "Modern Suites",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2774&auto=format&fit=crop",
        isReal: false
    },
    {
        id: 6,
        title: "Haven",
        category: "Eco Lodge",
        image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=2948&auto=format&fit=crop",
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
