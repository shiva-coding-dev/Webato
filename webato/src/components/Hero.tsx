import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";

function Hero() {
    const [titleNumber, setTitleNumber] = useState(0);
    const titles = useMemo(
        () => ["websites", "designs", "experiences", "brands", "futures"],
        []
    );

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (titleNumber === titles.length - 1) {
                setTitleNumber(0);
            } else {
                setTitleNumber(titleNumber + 1);
            }
        }, 2000);
        return () => clearTimeout(timeoutId);
    }, [titleNumber, titles]);

    return (
        <div className="w-full bg-transparent relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex gap-8 py-20 lg:py-32 items-center justify-center flex-col">
                    <div className="flex gap-4 flex-col items-center">
                        <img
                            src="/assets/webatoNameLogo.png"
                            alt="Webato"
                            className="h-50 w-auto object-contain"
                        />
                        {/*  <h1 className="text-5xl sm:text-6xl md:text-8xl font-light tracking-tighter text-center text-black" style={{ transform: "scaleY(1.1)" }}>
                            Webato
                        </h1> */}
                        <div className="text-4xl md:text-6xl max-w-4xl tracking-tighter text-center font-normal text-black flex flex-col md:flex-row items-center justify-center gap-2 md:gap-3">
                            <span className="text-gray-900">We build</span>
                            <span className="relative flex justify-center overflow-hidden h-[1.2em]">
                                <AnimatePresence mode="popLayout">
                                    <motion.span
                                        key={titles[titleNumber]}
                                        className="font-semibold text-black whitespace-nowrap"
                                        initial={{ opacity: 0, y: "100%" }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: "-100%" }}
                                        transition={{ type: "spring", stiffness: 50, damping: 20 }}
                                    >
                                        {titles[titleNumber]}
                                    </motion.span>
                                </AnimatePresence>
                            </span>
                        </div>

                        <p className="text-lg md:text-xl leading-relaxed tracking-tight text-gray-500 max-w-2xl text-center mt-4">
                            Premium web design and development for modern businesses.
                            We craft digital experiences that engage, convert, and inspire.
                        </p>
                    </div>
                    <div className="flex flex-row gap-3 mt-8">
                        <Button size="lg" className="gap-4 text-base h-12 px-8">
                            Get Started <MoveRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export { Hero };
