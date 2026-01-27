import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
interface Template {
    id: number;
    title: string;
    category: string;
    image?: string;
    link?: string;
    isReal?: boolean;
}

const templates: Template[] = [
    {
        id: 1,
        title: "Grilli",
        category: "Fine Dining",
        image: "/templates/grilli/assets/grilli_redirect.png",
        link: "/templates/grilli",
        isReal: true
    },
    { id: 2, title: "Vellora", category: "Casual", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2874&auto=format&fit=crop", link: "/templates/vellora", isReal: true },
    { id: 3, title: "Sushi Zen", category: "Japanese", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2940&auto=format&fit=crop" },
    { id: 4, title: "Urban Café", category: "Coffee & Brunch", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2894&auto=format&fit=crop" },
    { id: 5, title: "La Pizza", category: "Italian", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=2932&auto=format&fit=crop" },
    { id: 6, title: "Burger Joint", category: "Fast Food", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2542&auto=format&fit=crop" },
    { id: 7, title: "Taco Fiesta", category: "Mexican", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=2880&auto=format&fit=crop" },
    { id: 8, title: "Green Bowl", category: "Healthy", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2940&auto=format&fit=crop" },
    { id: 9, title: "Steakhouse", category: "Premium", image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2940&auto=format&fit=crop" },
];

function TemplateDeck() {
    const navigate = useNavigate();

    return (
        <div className="w-full bg-transparent py-24" id="restaurant-templates">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-black mb-6">
                        Featured Templates
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
                        Hand-crafted, highly responsive, and conversion-optimized designs.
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

export { TemplateDeck };
