"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface Logo {
    id: number;
    name: string;
    src: string;
    link?: string;
}

interface LogoColumnProps {
    logos: Logo[];
    columnIndex: number;
    currentTime: number;
}

function LogoColumn({ logos, columnIndex, currentTime }: LogoColumnProps) {
    const CYCLE_DURATION = 3000; // Slower cycle for better visibility
    const columnDelay = columnIndex * 200;
    const adjustedTime = (currentTime + columnDelay) % (CYCLE_DURATION * logos.length);
    const currentIndex = Math.floor(adjustedTime / CYCLE_DURATION);
    const currentLogo = logos[currentIndex];

    if (!currentLogo) return null;

    return (
        <motion.div
            className="relative h-20 w-32 overflow-hidden md:h-32 md:w-56"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                delay: columnIndex * 0.1,
                duration: 0.5,
                ease: "easeOut",
            }}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={`${currentLogo.id}-${currentIndex}`}
                    className="absolute inset-0 flex items-center justify-center p-4"
                    initial={{ y: "20%", opacity: 0 }}
                    animate={{
                        y: "0%",
                        opacity: 1,
                        transition: {
                            type: "spring",
                            stiffness: 300,
                            damping: 25,
                        },
                    }}
                    exit={{
                        y: "-20%",
                        opacity: 0,
                        transition: { duration: 0.4 },
                    }}
                >
                    {/* Using text fallback for logos if images fail, or SVG placeholders */}
                    <div className="flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 pointer-events-auto">
                        {currentLogo.link ? (
                            <a href={currentLogo.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                                {currentLogo.src ? (
                                    <img
                                        src={currentLogo.src}
                                        alt={currentLogo.name}
                                        className="max-w-full max-h-full object-contain cursor-pointer"
                                    />
                                ) : (
                                    <div className="text-xl font-bold text-gray-400 border-2 border-dashed border-gray-300 p-2 rounded cursor-pointer">{currentLogo.name}</div>
                                )}
                            </a>
                        ) : (
                            <>
                                {currentLogo.src ? (
                                    <img
                                        src={currentLogo.src}
                                        alt={currentLogo.name}
                                        className="max-w-full max-h-full object-contain"
                                    />
                                ) : (
                                    <div className="text-xl font-bold text-gray-400 border-2 border-dashed border-gray-300 p-2 rounded">{currentLogo.name}</div>
                                )}
                            </>
                        )}
                    </div>
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
}

interface LogoCarouselProps {
    columns?: number;
    logos: Logo[];
}

export function BrandCarousel({ columns = 3, logos }: LogoCarouselProps) {
    const [logoColumns, setLogoColumns] = useState<Logo[][]>([]);
    const [time, setTime] = useState(0);

    const distributeLogos = useCallback(
        (logos: Logo[]) => {
            const shuffled = [...logos]; // Use deterministic order or shuffle if preferred
            const result: Logo[][] = Array.from({ length: columns }, () => []);

            shuffled.forEach((logo, index) => {
                result[index % columns].push(logo);
            });

            const maxLength = Math.max(...result.map((col) => col.length));
            result.forEach((col) => {
                while (col.length < maxLength) {
                    col.push(shuffled[Math.floor(Math.random() * shuffled.length)]);
                }
            });

            return result;
        },
        [columns]
    );

    useEffect(() => {
        setLogoColumns(distributeLogos(logos));
    }, [logos, distributeLogos]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTime((prev) => prev + 100);
        }, 100);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full bg-transparent py-12 border-b border-gray-50">
            <div className="container mx-auto px-4">
                <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">Trusted by many customers</p>
                <div className="flex justify-center gap-8 md:gap-12 pointer-events-none select-none">
                    {logoColumns.map((columnLogos, index) => (
                        <LogoColumn
                            key={index}
                            logos={columnLogos}
                            columnIndex={index}
                            currentTime={time}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
