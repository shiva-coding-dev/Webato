import { motion } from "framer-motion";

function ComingSoon() {
    return (
        <div className="w-full bg-transparent py-32 border-t border-gray-100">
            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4 block">
                        Fashion & Retail
                    </span>
                    <h2 className="text-5xl md:text-7xl font-serif text-gray-900 mb-6 italic">
                        Apparel Collection
                    </h2>
                    <div className="inline-block border-b-2 border-black pb-1">
                        <p className="text-2xl font-light text-gray-600">Coming Soon</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export { ComingSoon };
