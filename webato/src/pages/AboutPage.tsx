import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Linkedin, Twitter, Instagram } from "lucide-react";

export function AboutPage() {
    return (
        <div className="min-h-screen bg-white text-black relative font-sans">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M90 0 L0 20 L15 100 L100 0 Z" fill="rgba(0,0,0,0.02)" />
                    <line x1="90" y1="0" x2="0" y2="20" stroke="rgba(0,0,0,0.05)" strokeWidth="0.2" />
                    <line x1="90" y1="0" x2="15" y2="100" stroke="rgba(0,0,0,0.05)" strokeWidth="0.2" />
                </svg>
            </div>

            <div className="relative z-10 w-full">
                <Navbar />

                <main className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-20">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                            style={{ transform: "scaleY(1.1)" }}
                        >
                            About Webato
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto font-light"
                        >
                            We build digital experiences that define brands.
                        </motion.p>
                    </div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center mb-24">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <h2 className="text-3xl font-bold tracking-tight">Our Mission</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                At Webato, we believe that every business deserves a digital presence that is as unique and powerful as its vision. We don't just build websites; we craft immersive digital ecosystems using the latest in design and technology.
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                From local bistros to global enterprises, our templates and custom solutions are designed to scale, perform, and impress.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-gray-50 h-[400px] rounded-3xl border border-gray-100 flex items-center justify-center overflow-hidden relative"
                        >
                            {/* Abstract Illustration Placeholder */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-gray-50 to-gray-100" />
                            <img src="/assets/webato_logo.jpg" alt="Webato Logo" className="w-full h-full object-cover" />
                            {/* <div className="w-32 h-32 border-4 border-black rounded-full flex items-center justify-center z-10">
                                <span className="text-4xl font-bold">W</span>
                            </div> */}
                        </motion.div>
                    </div>

                    {/* Co-Founders Section */}
                    <div className="mb-24">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl font-bold text-center mb-16 tracking-tight"
                        >
                            Meet the Founders
                        </motion.h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                            {/* Raj */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center text-center space-y-4"
                            >
                                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-gray-100 shadow-xl bg-gray-200">
                                    <img
                                        src="/assets/raj_image.jpeg"
                                        alt="Raj Pratap Singh Gurjar"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold">Raj Pratap Singh Gurjar</h3>
                                    <p className="text-gray-500 font-medium mb-3">Co-Founder</p>
                                    <div className="flex gap-4 justify-center mt-2">
                                        <a href="https://www.linkedin.com/in/rajpragur/" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                                            <Linkedin className="w-5 h-5" />
                                        </a>
                                        <a href="https://x.com/rajpragur" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                                            <Twitter className="w-5 h-5" />
                                        </a>
                                        <a href="https://www.instagram.com/rajpragur/" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                                            <Instagram className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Shiva */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                viewport={{ once: true }}
                                className="flex flex-col items-center text-center space-y-4"
                            >
                                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-gray-100 shadow-xl bg-gray-200">
                                    <img
                                        src="/assets/shiva_image.jpeg"
                                        alt="Shiva Gupta"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold">Shiva Gupta</h3>
                                    <p className="text-gray-500 font-medium mb-3">Co-Founder</p>
                                    <div className="flex gap-4 justify-center mt-2">
                                        <a href="https://www.linkedin.com/in/shiva-gupta-iit-patna/" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                                            <Linkedin className="w-5 h-5" />
                                        </a>
                                        <a href="https://www.instagram.com/_shiva_gupta___/" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-100 rounded-full hover:bg-black hover:text-white transition-all">
                                            <Instagram className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Stats or Core Values */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-t border-gray-100 pt-20">
                        {[
                            { label: "Design First", desc: "Aesthetics that drive conversion." },
                            { label: "Performance", desc: "Blazing fast load times." },
                            { label: "Scalability", desc: "Built to grow with you." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="p-6"
                            >
                                <h3 className="text-2xl font-bold mb-2">{item.label}</h3>
                                <p className="text-gray-500">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    );
}
