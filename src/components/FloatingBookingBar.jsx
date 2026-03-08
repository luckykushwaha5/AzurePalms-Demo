import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import DatePicker from 'react-datepicker';
import { Calendar, Users, ChevronRight } from 'lucide-react';
import 'react-datepicker/dist/react-datepicker.css';

import availabilityData from '../data/availability.json';
import { isWithinInterval, parseISO } from 'date-fns';

const FloatingBookingBar = ({ onBookNow }) => {
    const { t } = useTranslation();
    const [isVisible, setIsVisible] = useState(false);
    const [checkIn, setCheckIn] = useState(null);
    const [checkOut, setCheckOut] = useState(null);
    const [guests, setGuests] = useState('2');
    const [isLowAvailability, setIsLowAvailability] = useState(false);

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

    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        // Calculate if we're near the bottom (roughly within the footer area)
        const isNearBottom = latest + window.innerHeight >= document.documentElement.scrollHeight - 400;

        if (latest > 500 && !isNearBottom) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    });

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0, x: "-50%" }}
                    animate={{ y: 0, opacity: 1, x: "-50%" }}
                    exit={{ y: 100, opacity: 0, x: "-50%" }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    style={{ left: '50%' }}
                    className="fixed bottom-6 w-[95%] max-w-6xl z-[40]"
                >
                    <div className="glass-panel w-full relative overflow-visible">
                        <div className="absolute inset-0 bg-white/5 pointer-events-none rounded-[inherit]" />

                        {/* --- DESKTOP VIEW --- */}
                        <div className="hidden md:flex p-4 md:px-8 md:py-6 items-center gap-6 md:gap-12 w-full">
                            {/* Check-in */}
                            <div className="flex-1 w-full md:w-auto">
                                <label className="flex items-center text-[9px] uppercase tracking-[0.2em] text-premium-900/40 font-bold mb-2 ml-1">
                                    <Calendar className="w-3 h-3 mr-2 text-gold" />
                                    {t('floatingBar.arrival')}
                                </label>
                                <DatePicker
                                    selected={checkIn}
                                    onChange={(date) => handleDateChange('in', date)}
                                    placeholderText={t('floatingBar.placeholder')}
                                    className="w-full bg-secondary/30 border-none py-2 px-3 text-premium-900 text-sm focus:ring-1 focus:ring-gold/30 outline-none rounded-lg"
                                />
                            </div>

                            {/* Check-out */}
                            <div className="flex-1 w-full md:w-auto">
                                <label className="flex items-center text-[9px] uppercase tracking-[0.2em] text-premium-900/40 font-bold mb-2 ml-1">
                                    <Calendar className="w-3 h-3 mr-2 text-gold" />
                                    {t('floatingBar.departure')}
                                </label>
                                <DatePicker
                                    selected={checkOut}
                                    onChange={(date) => handleDateChange('out', date)}
                                    placeholderText={t('floatingBar.placeholder')}
                                    className="w-full bg-secondary/30 border-none py-2 px-3 text-premium-900 text-sm focus:ring-1 focus:ring-gold/30 outline-none rounded-lg"
                                />
                            </div>

                            {/* Guests */}
                            <div className="flex-[0.5] w-full md:w-auto min-w-[120px]">
                                <label className="flex items-center text-[9px] uppercase tracking-[0.2em] text-premium-900/40 font-bold mb-2 ml-1">
                                    <Users className="w-3 h-3 mr-2 text-gold" />
                                    {t('floatingBar.partySize')}
                                </label>
                                <select
                                    value={guests}
                                    onChange={(e) => setGuests(e.target.value)}
                                    className="w-full bg-secondary/30 border-none py-2 px-3 text-premium-900 text-sm focus:ring-1 focus:ring-gold/30 outline-none rounded-lg cursor-pointer appearance-none uppercase"
                                >
                                    <option value="1">1 {t('hero.guests', { count: 1 }).replace(/party size/i, 'GUEST')}</option>
                                    <option value="2">2 {t('hero.guests', { count: 2 }).replace(/party size/i, 'GUESTS')}</option>
                                    <option value="3">3 {t('hero.guests', { count: 3 }).replace(/party size/i, 'GUESTS')}</option>
                                    <option value="4+">4+ {t('hero.guests', { count: 4 }).replace(/party size/i, 'GUESTS')}</option>
                                </select>
                            </div>

                            {/* Action */}
                            <div className="w-full md:w-auto pt-4 md:pt-0">
                                <motion.button
                                    onClick={() => onBookNow(null, checkIn, checkOut, guests)}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="luxury-button !px-12 !py-4 rounded-xl !text-[11px] font-bold shadow-2xl w-full md:w-auto uppercase"
                                >
                                    {t('floatingBar.reserve')}
                                </motion.button>
                            </div>
                        </div>

                        {/* --- MOBILE VIEW --- */}
                        <div className="flex md:hidden p-4 items-center justify-between w-full">
                            <div className="flex flex-col ml-2">
                                <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-premium-900/60 mb-0.5 opacity-80">{t('nav.bookNow')}</span>
                                <span className="text-base font-serif text-primary tracking-wide">Azure Palms</span>
                            </div>
                            <motion.button
                                onClick={() => onBookNow(null, checkIn, checkOut, guests)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="luxury-button !py-3 !px-6 !text-[11px] font-bold shadow-xl uppercase rounded-lg"
                            >
                                {t('floatingBar.reserve')}
                            </motion.button>
                        </div>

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
                                    exit={{ opacity: 0, y: 20 }}
                                    className="absolute -top-14 left-0 right-0 bg-red-600/90 backdrop-blur-md text-white py-2 px-4 rounded-lg text-xs font-medium flex items-center justify-center space-x-2 shadow-lg z-30 mx-4 md:mx-0"
                                >
                                    <span>⚠ {t('hero.lowAvailability')}</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FloatingBookingBar;
