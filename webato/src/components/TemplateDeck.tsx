import { motion } from "framer-motion";

const templates = [
    { id: 1, title: "Bistro Modern", category: "Fine Dining", color: "bg-orange-50" },
    { id: 2, title: "Urban Café", category: "Coffee Shop", color: "bg-blue-50" },
    { id: 3, title: "Spice Route", category: "Ethnic Cuisine", color: "bg-red-50" },
    { id: 4, title: "Green Bowl", category: "Healthy Fast Food", color: "bg-green-50" },
    { id: 5, title: "Sushi Zen", category: "Japanese", color: "bg-stone-50" },
    { id: 6, title: "Bella Pasta", category: "Italian", color: "bg-yellow-50" },
];

function TemplateDeck() {
    return (
        <div className="w-full bg-gray-50 py-24">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                        Restaurant Templates
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Choose from our premium collection of mobile-first restaurant templates.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {templates.map((template) => (
                        <motion.div
                            key={template.id}
                            className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-white/40 backdrop-blur-sm shadow-sm cursor-pointer border border-gray-100"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <div className={`absolute inset-0 ${template.color} opacity-50 transition-colors duration-500`} />

                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <span className="bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-semibold tracking-wide shadow-sm">
                                    View Demo
                                </span>
                            </div>

                            {/* Overlay Content */}
                            <div className="absolute inset-x-0 bottom-0 p-8">
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{template.category}</p>
                                <h3 className="text-2xl font-bold text-gray-900">{template.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export { TemplateDeck };
