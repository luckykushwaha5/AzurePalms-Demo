import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Mail, Phone, MapPin, Receipt, TrendingUp } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useState, useEffect, useMemo } from 'react';
import { rooms } from '../data/rooms';
import { calculateBookingPrice } from '../utils/pricing';
import heroImg from '../assets/images/hero.png';

const BookingModal = ({ isOpen, onClose, onConfirm, initialRoomId, initialCheckIn, initialCheckOut, initialGuests }) => {
    const { t } = useTranslation();
    const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm({
        defaultValues: {
            roomType: 'ocean-view-suite',
            guests: '2'
        }
    });

    const [checkIn, setCheckIn] = useState(null);
    const [checkOut, setCheckOut] = useState(null);
    const [dateError, setDateError] = useState('');

    const watchedRoomType = watch('roomType');
    const watchedGuests = watch('guests');

    useEffect(() => {
        if (isOpen) {
            if (initialRoomId) {
                setValue('roomType', initialRoomId);
                const foundRoom = rooms.find(r => r.id === initialRoomId);
                // Only default to room capacity if the user didn't explicitly pick a party size
                if (foundRoom && !initialGuests) {
                    setValue('guests', parseInt(foundRoom.capacity));
                }
            }

            if (initialGuests) {
                setValue('guests', parseInt(initialGuests));
            }
            if (initialCheckIn) {
                const dateIn = new Date(initialCheckIn);
                if (!isNaN(dateIn.getTime())) setCheckIn(dateIn);
            }
            if (initialCheckOut) {
                const dateOut = new Date(initialCheckOut);
                if (!isNaN(dateOut.getTime())) setCheckOut(dateOut);
            }
        }
    }, [isOpen, initialRoomId, initialCheckIn, initialCheckOut, initialGuests, setValue]);

    // Handle user explicitly changing the room type from the dropdown to auto-sync guests
    // useEffect(() => {
    //     if (watchedRoomType && isOpen) {
    //         const foundRoom = rooms.find(r => r.id === watchedRoomType);
    //         if (foundRoom) {
    //             // Optional: Set guests to base capacity automatically when dropdown changes
    //             // setValue('guests', parseInt(foundRoom.capacity));
    //         }
    //     }
    // }, [watchedRoomType, isOpen, setValue]);

    const pricing = useMemo(() => {
        if (checkIn && checkOut && watchedRoomType) {
            if (checkIn >= checkOut) return null;

            const room = rooms.find(r => r.id === watchedRoomType);
            const baseCap = room ? parseInt(room.capacity) : 2;

            return calculateBookingPrice(
                room?.price || 0,
                checkIn,
                checkOut,
                watchedGuests || 1,
                baseCap
            );
        }
        return null;
    }, [checkIn, checkOut, watchedRoomType, watchedGuests]);

    const onSubmit = (data) => {
        if (!checkIn || !checkOut) {
            setDateError(t('bookingModal.dateError', 'Please select valid arrival and departure dates'));
            return;
        }
        if (checkIn >= checkOut) {
            setDateError(t('bookingModal.dateErrorInvalid', 'Departure date must be after arrival'));
            return;
        }

        setDateError('');

        if (onConfirm && pricing) {
            onConfirm(pricing.total);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-primary/40 backdrop-blur-md z-[60]"
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20, x: "-50%" }}
                        animate={{ opacity: 1, scale: 1, y: "-50%", x: "-50%" }}
                        exit={{ opacity: 0, scale: 0.9, y: 20, x: "-50%" }}
                        style={{ top: '50%', left: '50%' }}
                        className="fixed w-full max-w-5xl bg-secondary z-[70] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
                    >
                        {/* Visual Side & Pricing Info */}
                        <div className="hidden md:flex w-2/5 relative flex-col bg-primary overflow-y-auto">
                            <div className="relative h-64 shrink-0">
                                <img
                                    src={heroImg}
                                    alt="Luxury Resort"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-primary/40" />
                                <div className="absolute bottom-8 left-8 right-8 text-white">
                                    <h3 className="text-2xl font-serif">Your Grand Escape</h3>
                                </div>
                            </div>

                            <div className="p-8 text-white flex-1 flex flex-col">
                                <h4 className="flex items-center text-gold text-[10px] uppercase tracking-[0.3em] font-bold mb-6">
                                    <Receipt className="w-3 h-3 mr-2" />
                                    Pricing Breakdown
                                </h4>

                                <AnimatePresence mode="wait">
                                    {pricing ? (
                                        <motion.div
                                            key="pricing"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="space-y-6 flex-1"
                                        >
                                            <div className="space-y-3">
                                                <div className="flex justify-between items-center text-sm font-light">
                                                    <span className="opacity-60">{pricing.nights} Nights Rate</span>
                                                    <span>${pricing.roomTotal}</span>
                                                </div>
                                                {pricing.weekendSurcharge > 0 && (
                                                    <div className="flex justify-between items-center text-sm font-light text-gold">
                                                        <span className="opacity-60">Weekend Surcharge</span>
                                                        <span>+${pricing.weekendSurcharge}</span>
                                                    </div>
                                                )}
                                                {pricing.additionalGuestFee > 0 && (
                                                    <div className="flex justify-between items-center text-sm font-light">
                                                        <span className="opacity-60">Extra Guest Fee</span>
                                                        <span>+${pricing.additionalGuestFee}</span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="pt-6 border-t border-white/10 mt-auto">
                                                <div className="flex justify-between items-baseline mb-2">
                                                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40">Total Amount</span>
                                                    <span className="text-4xl font-serif text-gold">${pricing.total}</span>
                                                </div>
                                                <p className="text-[8px] uppercase tracking-widest opacity-30 italic">All luxury taxes and concierge fees included</p>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center h-full opacity-30 text-center py-10">
                                            <Calendar className="w-8 h-8 mb-4 stroke-1" />
                                            <p className="text-xs uppercase tracking-widest leading-relaxed">Select dates to view<br />your custom pricing</p>
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Form Side */}
                        <div className="w-full md:w-3/5 p-6 md:p-12 relative overflow-y-auto">
                            <button
                                onClick={onClose}
                                type="button"
                                className="absolute top-6 right-6 text-primary/50 hover:text-gold transition-colors p-2 z-10"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="mb-10">
                                <span className="text-gold font-medium uppercase tracking-[0.2em] text-[10px] block mb-2">Private Reservation</span>
                                <h2 className="text-3xl font-serif text-primary">Book Your Stay</h2>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                                {/* Dates */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 relative pb-2">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-premium-900/40 font-bold ml-1">
                                            Arrival
                                        </label>
                                        <div className="relative group">
                                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50 group-hover:text-gold transition-colors z-10" />
                                            <DatePicker
                                                selected={checkIn}
                                                onChange={(date) => { setCheckIn(date); setDateError(''); }}
                                                placeholderText="SELECT DATE"
                                                className="w-full bg-white border border-gray-100 py-3 pl-12 pr-4 text-[10px] tracking-[0.1em] focus:border-gold focus:outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-premium-900/40 font-bold ml-1">
                                            Departure
                                        </label>
                                        <div className="relative group">
                                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50 group-hover:text-gold transition-colors z-10" />
                                            <DatePicker
                                                selected={checkOut}
                                                onChange={(date) => { setCheckOut(date); setDateError(''); }}
                                                placeholderText="SELECT DATE"
                                                className="w-full bg-white border border-gray-100 py-3 pl-12 pr-4 text-[10px] tracking-[0.1em] focus:border-gold focus:outline-none transition-colors"
                                            />
                                        </div>
                                    </div>
                                    {dateError && <span className="text-[9px] text-red-500 absolute bottom-0 left-0 uppercase font-bold tracking-widest">{dateError}</span>}
                                </div>

                                {/* Guests & Room */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                    <div className="relative group">
                                        <label className="text-[10px] uppercase tracking-widest text-premium-900/40 font-bold ml-1 mb-2 block">Party Size</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50 group-hover:text-gold transition-colors" />
                                            <select
                                                {...register('guests', { valueAsNumber: true })}
                                                className="w-full bg-white border border-gray-100 py-3 pl-12 pr-4 text-[10px] tracking-[0.1em] focus:border-gold focus:outline-none transition-colors appearance-none"
                                            >
                                                <option value="1">1 GUEST</option>
                                                <option value="2">2 GUESTS</option>
                                                <option value="3">3 GUESTS</option>
                                                <option value="4">4 GUESTS</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="relative group">
                                        <label className="text-[10px] uppercase tracking-widest text-premium-900/40 font-bold ml-1 mb-2 block">Villa Type</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50 group-hover:text-gold transition-colors" />
                                            <select
                                                {...register('roomType')}
                                                className="w-full bg-white border border-gray-100 py-3 pl-12 pr-4 text-[10px] tracking-[0.1em] focus:border-gold focus:outline-none transition-colors appearance-none"
                                            >
                                                {rooms.map(room => (
                                                    <option key={room.id} value={room.id}>{room.title.toUpperCase()}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Personal Info */}
                                <div className="space-y-6 pt-4 border-t border-gray-50">
                                    <div className="relative group">
                                        <input
                                            {...register('fullName', { required: true })}
                                            placeholder="NAME OF THE PRESTIGIOUS GUEST"
                                            className="w-full bg-white border border-gray-100 py-3 px-4 text-[10px] tracking-[0.1em] focus:border-gold focus:outline-none transition-colors"
                                        />
                                        {errors.fullName && <span className="text-[9px] text-red-500 absolute -bottom-4 left-0 uppercase font-bold tracking-widest">Required</span>}
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                        <input
                                            {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                                            placeholder="EMAIL FOR CORRESPONDENCE"
                                            className="w-full bg-white border border-gray-100 py-3 px-4 text-[10px] tracking-[0.1em] focus:border-gold focus:outline-none transition-colors"
                                        />
                                        <input
                                            {...register('phone', { required: true })}
                                            placeholder="SECURE CONTACT NUMBER"
                                            className="w-full bg-white border border-gray-100 py-3 px-4 text-[10px] tracking-[0.1em] focus:border-gold focus:outline-none transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="pt-6">
                                    <button
                                        type="submit"
                                        className="luxury-button w-full flex items-center justify-center space-x-3 tracking-[0.3em] font-bold"
                                    >
                                        <span>CONFIRM RESERVATION</span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default BookingModal;
