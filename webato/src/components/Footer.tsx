function Footer() {
    return (
        <footer className="w-full bg-transparent border-t border-gray-100 py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <img
                            src="/assets/webato_logo.jpg"
                            alt="Webato"
                            className="h-8 w-auto object-contain"
                        />
                        <span className="text-xl font-bold tracking-tight text-black">Webato</span>
                    </div>

                    <div className="flex gap-8 text-sm text-gray-500">
                        <a href="#" className="hover:text-black transition-colors">Privacy</a>
                        <a href="#" className="hover:text-black transition-colors">Terms</a>
                        <a href="#" className="hover:text-black transition-colors">Twitter</a>
                        <a href="#" className="hover:text-black transition-colors">Instagram</a>
                    </div>

                    <div className="text-sm text-gray-400">
                        © {new Date().getFullYear()} Webato Inc.
                    </div>
                </div>
            </div>
        </footer>
    );
}

export { Footer };
