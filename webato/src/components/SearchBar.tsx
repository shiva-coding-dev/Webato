import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";

export function SearchBar() {
    const [isFocused, setIsFocused] = useState(false);
    const [query, setQuery] = useState("");

    return (
        <div className="w-full flex justify-center items-center py-12 bg-transparent">
            <motion.div
                initial={false}
                animate={{
                    width: isFocused ? "600px" : "450px",
                    borderColor: isFocused ? "rgba(0,0,0,1)" : "rgba(0,0,0,0.1)",
                    boxShadow: isFocused
                        ? "0 20px 40px -10px rgba(0,0,0,0.1)"
                        : "0 10px 20px -5px rgba(0,0,0,0.05)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="relative flex items-center bg-white border border-black/10 rounded-full overflow-hidden p-2"
            >
                <Search className={`ml-4 w-5 h-5 transition-colors duration-300 ${isFocused ? "text-black" : "text-gray-400"}`} />

                <input
                    type="text"
                    placeholder="Search templates, businesses, or styles..."
                    className="flex-1 h-12 px-4 bg-transparent outline-none text-black placeholder:text-gray-400 text-lg font-medium"
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onChange={(e) => setQuery(e.target.value)}
                    value={query}
                />

                <AnimatePresence>
                    {isFocused && (
                        <motion.button
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-white hover:bg-gray-900 transition-colors"
                        >
                            <ArrowRight className="w-5 h-5" />
                        </motion.button>
                    )}
                </AnimatePresence>

                {!isFocused && (
                    <div className="w-12 h-12 flex items-center justify-center text-gray-300">
                        <span className="text-xs border border-gray-200 rounded px-1.5 py-0.5">/</span>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
