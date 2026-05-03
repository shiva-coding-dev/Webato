import { Button } from "@/components/ui/button";

export function LuxHero() {
    return (
        <section className="relative h-screen flex flex-col justify-center items-center text-center text-white p-4">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2940&auto=format&fit=crop"
                    alt="Luxury Hotel"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto space-y-6">
                <h2 className="text-lg md:text-xl uppercase tracking-[0.2em] font-light text-yellow-400">
                    The Ultimate Luxury Experience
                </h2>
                <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
                    Welcome to <br /> Delight Hotels
                </h1>
                <p className="text-lg md:text-xl font-light text-gray-100 max-w-2xl mx-auto">
                    Experience the perfect blend of modern luxury and timeless elegance.
                </p>

                <div className="pt-8">
                    <Button className="bg-yellow-500 hover:bg-yellow-600 text-white border-0 rounded-none px-10 py-7 text-sm font-bold tracking-widest uppercase transition-transform hover:scale-105">
                        Book Your Stay
                    </Button>
                </div>
            </div>
        </section>
    );
}
