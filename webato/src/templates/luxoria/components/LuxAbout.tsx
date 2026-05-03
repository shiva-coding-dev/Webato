export function LuxAbout() {
    return (
        <section className="py-24 bg-white" id="about">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div className="relative h-[500px] overflow-hidden group">
                    <img
                        src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2940&auto=format&fit=crop"
                        alt="Hotel Interior"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-400/20 rounded-full z-0" />
                </div>

                <div className="pl-0 md:pl-10">
                    <h3 className="text-yellow-500 uppercase tracking-widest text-sm font-bold mb-4">About Us</h3>
                    <h2 className="text-4xl font-serif text-blue-900 font-bold mb-6">
                        A Best Place to Enjoy Your Life
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-6 font-light">
                        Transcend the ordinary and discover a haven of tranquility at Delight Hotels.
                        We believe in crafting unforgettable memories through personalized service,
                        exquisite dining, and world-class amenities. Our commitment to excellence
                        ensures that every moment of your stay is nothing short of perfection.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-8 font-light">
                        Whether you're here for business or leisure, our dedicated team is here
                        to cater to your every need, making you feel right at home from the moment you arrive.
                    </p>

                    <button className="text-blue-900 font-bold uppercase tracking-widest text-sm border-b-2 border-yellow-500 pb-1 hover:text-yellow-600 transition-colors">
                        Learn More
                    </button>
                </div>
            </div>
        </section>
    );
}
