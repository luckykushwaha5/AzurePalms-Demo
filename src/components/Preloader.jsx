import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const Preloader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [isDrawingComplete, setIsDrawingComplete] = useState(false);

    useEffect(() => {
        // SVG drawing animation takes ~2s, then we hold for 0.5s before opening
        const timer = setTimeout(() => {
            setIsDrawingComplete(true);
            setTimeout(onComplete, 800); // Trigger the App.jsx unmount
        }, 2200);

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            <motion.div
                key="preloader"
                className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none"
            >
                {/* Left Door */}
                <motion.div
                    initial={{ x: "0%" }}
                    animate={isDrawingComplete ? { x: "-100%" } : { x: "0%" }}
                    transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                    className="absolute top-0 left-0 w-1/2 h-full bg-premium-900 border-r border-white/5"
                />

                {/* Right Door */}
                <motion.div
                    initial={{ x: "0%" }}
                    animate={isDrawingComplete ? { x: "100%" } : { x: "0%" }}
                    transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                    className="absolute top-0 right-0 w-1/2 h-full bg-premium-900 border-l border-white/5"
                />

                {/* Content Container (Fades out earlier than doors opening) */}
                <motion.div
                    initial={{ opacity: 1 }}
                    animate={isDrawingComplete ? { opacity: 0, scale: 1.1 } : { opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative z-10 flex flex-col items-center"
                >
                    {/* SVG Monogram Draw */}
                    <div className="w-24 h-24 md:w-32 md:h-32 mb-8 relative">
                        {/* Glow effect that pulses gently while drawing */}
                        <motion.div
                            animate={{ opacity: [0.2, 0.5, 0.2] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 bg-gold blur-[40px] rounded-full"
                        />

                        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl relative z-10">
                            {/* Stylized 'A' for Azure Palms */}
                            <motion.path
                                d="M50 15 L15 85 M50 15 L85 85 M30 60 L70 60"
                                stroke="#D4AF37"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 1 }}
                                transition={{
                                    duration: 1.8,
                                    ease: "easeInOut",
                                    pathLength: { type: "tween", duration: 1.8, ease: "easeInOut" }
                                }}
                            />
                        </svg>
                    </div>

                    {/* Typography */}
                    <div className="text-center overflow-hidden">
                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
                            className="text-white font-serif text-2xl md:text-3xl tracking-[0.2em] mb-3 uppercase"
                        >
                            Azure Palms
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1 }}
                            className="text-gold/60 text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-light"
                        >
                            The Highest Standard
                        </motion.p>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default Preloader;
