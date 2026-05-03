import { useState } from "react";
import { HoveredLink, Menu, MenuItem, ProductItem } from "@/components/ui/navbar-menu";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar({ className }: { className?: string }) {
    const [active, setActive] = useState<string | null>(null);
    return (
        <div
            className={cn("fixed top-0 inset-x-0 w-full z-50", className)}
        >
            <div className="absolute inset-x-0 top-0 h-4 bg-white z-40" /> {/* Gap filler */}
            <div className="relative flex items-center justify-between px-6 py-4 bg-white border-b border-black/5 mt-4 rounded-2xl shadow-sm mx-4 max-w-7xl mx-auto z-50">
                {/* Logo Section */}
                <div className="flex items-center gap-2">
                    <img
                        src="/assets/webato_.jpg"
                        alt="Webato"
                        className="h-10 w-auto object-contain"
                    />
                    <span className="text-xl font-bold tracking-wider">WEBATO</span>
                </div>

                {/* Centered Menu */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                    <Menu setActive={setActive}>
                        <HoveredLink href="/">Home</HoveredLink>
                        <div className="h-6 w-px bg-gray-200 mx-8" />
                        <MenuItem setActive={setActive} active={active} item="Business">
                            <div className="text-sm grid grid-cols-2 gap-10 p-4">
                                <ProductItem
                                    title="Restaurants"
                                    href="/restaurants"
                                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?width=140&height=70&fit=crop"
                                    description="Elegant menus and reservation systems."
                                />
                                <ProductItem
                                    title="Education"
                                    href="#"
                                    src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                    description="LMS and school management portals."
                                />
                                <ProductItem
                                    title="Hotels"
                                    href="/hotels"
                                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?width=140&height=70&fit=crop"
                                    description="Booking engines for luxury stays."
                                />
                                <ProductItem
                                    title="Retail"
                                    href="#"
                                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?width=140&height=70&fit=crop"
                                    description="High conversion e-commerce stores."
                                />
                            </div>
                        </MenuItem>
                        <div className="h-6 w-px bg-gray-200 mx-8" />
                        <HoveredLink href="/about">About</HoveredLink>
                        <div className="h-6 w-px bg-gray-200 mx-8" />
                        <HoveredLink href="/contact">Contact</HoveredLink>
                    </Menu>
                </div>

                {/* Right Buttons */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" className="hidden md:flex text-black font-medium hover:bg-gray-100">
                        Log in
                    </Button>
                    <Button className="bg-black text-white hover:bg-gray-800 rounded-lg px-6">
                        Sign up
                    </Button>
                </div>
            </div>
        </div>
    );
}
