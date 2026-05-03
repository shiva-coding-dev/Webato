import { Button } from "@/components/ui/button";

const rooms = [
    {
        id: 1,
        title: "Deluxe Suite",
        price: 250,
        image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=2874&auto=format&fit=crop",
        description: "Spacious suite with city views and premium amenities."
    },
    {
        id: 2,
        title: "Executive Room",
        price: 400,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2774&auto=format&fit=crop",
        description: "Perfect for business travelers, featuring a workspace and lounge access."
    },
    {
        id: 3,
        title: "Ocean Villa",
        price: 850,
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2940&auto=format&fit=crop",
        description: "Private villa with direct ocean access and personal pool."
    }
];

export function LuxRooms() {
    return (
        <section className="py-24 bg-gray-50" id="rooms">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h3 className="text-yellow-500 uppercase tracking-widest text-sm font-bold mb-3">Accommodation</h3>
                    <h2 className="text-4xl font-serif text-blue-900 font-bold">Our Rooms</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {rooms.map((room) => (
                        <div key={room.id} className="bg-white group overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={room.image}
                                    alt={room.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 font-bold">
                                    ${room.price}/night
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-serif text-blue-900 font-bold mb-3 group-hover:text-yellow-600 transition-colors">
                                    {room.title}
                                </h3>
                                <p className="text-gray-500 mb-6 font-light">
                                    {room.description}
                                </p>
                                <Button className="w-full border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white rounded-none uppercase tracking-widest text-xs font-bold py-6 transition-colors" variant="outline">
                                    Check Availability
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
