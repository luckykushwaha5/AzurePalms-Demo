import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Calendar, Users } from 'lucide-react';
import { useState, useRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import heroImage from '../assets/images/hero.png';
import heroVideo from '../assets/video/hero-bg.mp4';

import availabilityData from '../data/availability.json';
import { format, isWithinInterval, parseISO } from 'date-fns';

const Hero = ({ onBookNow }) => {
    const { t } = useTranslation();
    const [checkIn, setCheckIn] = useState(null);
    const [checkOut, setCheckOut] = useState(null);
    const [guests, setGuests] = useState('2');
    const [isLowAvailability, setIsLowAvailability] = useState(false);

    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const checkDatesAvailability = (start, end) => {
        if (!start || !end) {
            setIsLowAvailability(false);
            return;
        }

        const allUnavailableDates = Object.values(availabilityData.unavailableDates).flat();
        const hasConflict = allUnavailableDates.some(dateStr => {
            const date = parseISO(dateStr);
            return isWithinInterval(date, { start, end });
        });

        setIsLowAvailability(hasConflict);
    };

    const handleDateChange = (type, date) => {
        if (type === 'in') {
            setCheckIn(date);
            checkDatesAvailability(date, checkOut);
        } else {
            setCheckOut(date);
            checkDatesAvailability(checkIn, date);
        }
    };

    return (
        <section ref={ref} className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
            {/* Cinematic Background Video/Image */}
            <motion.div style={{ y }} className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60 z-10" />
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    poster={heroImage}
                >
                    <source src={heroVideo} type="video/mp4" />
                    {/* Fallback to hero image if video fails or doesn't exist yet */}
                    <img src={heroImage} alt="Azure Palms Hero" className="w-full h-full object-cover" />
                </video>
            </motion.div>

            {/* Hero Content */}
            <motion.div style={{ opacity }} className="section-container relative z-20 flex flex-col items-center pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-center mb-12"
                >
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 1 }}
                        className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight drop-shadow-2xl font-serif px-4 md:px-0"
                    >
                        {t('hero.title')}<br />
                        <span className="text-gold font-serif italic">{t('hero.titleAccent')}</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-white/90 text-xl md:text-2xl font-light mb-10 tracking-[0.3em] uppercase"
                    >
                        {t('hero.subtitle')}
                    </motion.p>

                    <motion.button
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 0 25px rgba(212, 175, 55, 0.6)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onBookNow}
                        className="luxury-button group flex items-center mx-auto"
                    >
                        {t('hero.cta')}
                        <ChevronRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </motion.button>
                </motion.div>

                {/* Glassmorphism Booking Panel */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="w-full max-w-5xl glass-panel p-6 md:p-10 mt-8 md:mt-12 mx-4 md:mx-0 w-[calc(100%-2rem)] md:w-full"
                >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 items-end relative">
                        {/* Check-in */}
                        <div className="space-y-3">
                            <label className="flex items-center text-[10px] uppercase tracking-[0.2em] text-white/70 font-bold">
                                <Calendar className="w-3 h-3 mr-2 text-gold" />
                                {t('hero.checkIn')}
                            </label>
                            <div className="relative">
                                <DatePicker
                                    selected={checkIn}
                                    onChange={(date) => {
                                        setCheckIn(date);
                                        if (checkOut && date) checkDatesAvailability(date, checkOut);
                                    }}
                                    placeholderText={t('floatingBar.placeholder')}
                                    className="w-full bg-white/5 border border-white/10 py-3 px-4 text-white text-sm focus:border-gold focus:outline-none transition-colors rounded-lg backdrop-blur-sm"
                                />
                            </div>
                        </div>

                        {/* Check-out */}
                        <div className="space-y-3">
                            <label className="flex items-center text-[10px] uppercase tracking-[0.2em] text-white/70 font-bold">
                                <Calendar className="w-3 h-3 mr-2 text-gold" />
                                {t('hero.checkOut')}
                            </label>
                            <div className="relative">
                                <DatePicker
                                    selected={checkOut}
                                    onChange={(date) => {
                                        setCheckOut(date);
                                        if (checkIn && date) checkDatesAvailability(checkIn, date);
                                    }}
                                    placeholderText={t('floatingBar.placeholder')}
                                    className="w-full bg-white/5 border border-white/10 py-3 px-4 text-white text-sm focus:border-gold focus:outline-none transition-colors rounded-lg backdrop-blur-sm"
                                />
                            </div>
                        </div>

                        {/* Guests */}
                        <div className="space-y-3">
                            <label className="flex items-center text-[10px] uppercase tracking-[0.2em] text-white/70 font-bold">
                                <Users className="w-3 h-3 mr-2 text-gold" />
                                {t('hero.guests')}
                            </label>
                            <select
                                value={guests}
                                onChange={(e) => setGuests(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 py-3 px-4 text-white text-sm focus:border-gold focus:outline-none transition-colors rounded-lg backdrop-blur-sm appearance-none cursor-pointer uppercase"
                            >
                                <option value="1" className="bg-premium-800">1 GUEST</option>
                                <option value="2" className="bg-premium-800">2 GUESTS</option>
                                <option value="3" className="bg-premium-800">3 GUESTS</option>
                                <option value="4+" className="bg-premium-800">4+ GUESTS</option>
                            </select>
                        </div>

                        {/* Action */}
                        <motion.button
                            onClick={() => onBookNow(null, checkIn, checkOut, guests)}
                            whileHover={{
                                scale: 1.02,
                                boxShadow: "0 0 20px rgba(212, 175, 55, 0.4)"
                            }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-gold hover:bg-gold/90 text-white font-bold py-4 rounded-lg uppercase tracking-[0.2em] text-xs transition-all duration-300 shadow-lg"
                        >
                            {t('hero.checkAvailability')}
                        </motion.button>

                        {/* Availability Engine Alert */}
                        <AnimatePresence>
                            {isLowAvailability && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        scale: [1, 1.02, 1],
                                        transition: {
                                            scale: {
                                                repeat: Infinity,
                                                duration: 2,
                                                ease: "easeInOut"
                                            }
                                        }
                                    }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute -bottom-16 left-0 right-0 bg-red-600/90 backdrop-blur-md text-white py-3 px-6 rounded-lg text-sm font-medium flex items-center justify-center space-x-2 shadow-xl z-30"
                                >
                                    <span className="text-lg">⚠</span>
                                    <span>{t('hero.lowAvailability')}</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </motion.div>

            {/* Decorative Slide Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-20"
            >
                <span className="text-white/30 text-[9px] uppercase tracking-[0.3em] mb-2 font-light">{t('hero.scrollDown')}</span>
                <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
            </motion.div>
        </section>
    );
};

export default Hero;
