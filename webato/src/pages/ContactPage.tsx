import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export function ContactPage() {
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
                    <div className="text-center mb-20">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                            style={{ transform: "scaleY(1.1)" }}
                        >
                            Get in Touch
                        </motion.h1>
                        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto font-light">
                            We'd love to hear about your next project.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="space-y-12"
                        >
                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-1">Email Us</h3>
                                        <p className="text-gray-500 mb-1">For general inquiries and support.</p>
                                        <a href="mailto:rajpragur@gmail.com" className="text-lg font-medium border-b border-black hover:pb-1 transition-all">rajpragur@gmail.com</a>
                                        <br />
                                        <a href="mailto:shivaiitpatna@gmail.com" className="text-lg font-medium border-b border-black hover:pb-1 transition-all">shivaiitpatna@gmail.com</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gray-100 text-black flex items-center justify-center shrink-0">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-1">Call Us</h3>
                                        <p className="text-gray-500 mb-1">Mon-Fri from 9am to 6pm.</p>
                                        <a href="tel:+918353940979" className="text-lg font-medium border-b border-transparent hover:border-black transition-all">+91 8353940979</a>
                                        <br />
                                        <a href="tel:+919340592875" className="text-lg font-medium border-b border-transparent hover:border-black transition-all">+91 9340592875</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gray-100 text-black flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-1">Visit Us</h3>
                                        <p className="text-gray-500">
                                            3rd Floor, A-Block, Aryabhatta building,<br />
                                            IIT Patna, IN-801103
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-gray-50 p-8 rounded-3xl border border-gray-100"
                        >
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="first-name" className="text-sm font-medium text-gray-700">First Name</label>
                                        <input type="text" id="first-name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black/5 bg-white" placeholder="John" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="last-name" className="text-sm font-medium text-gray-700">Last Name</label>
                                        <input type="text" id="last-name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black/5 bg-white" placeholder="Doe" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                                    <input type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black/5 bg-white" placeholder="john@example.com" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                                    <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black/5 bg-white resize-none" placeholder="Tell us about your project..."></textarea>
                                </div>
                                <Button className="w-full bg-black text-white hover:bg-gray-800 py-6 rounded-xl text-lg mt-4">
                                    Send Message
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    );
}
