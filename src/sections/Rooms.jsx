import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { rooms } from '../data/rooms';
import { User, Flame, ChevronRight } from 'lucide-react';

const Rooms = ({ onBookNow }) => {
    const { t } = useTranslation();

    return (
        <section id="rooms" className="bg-white py-24 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full blur-[100px]" />
            </div>

            <div className="section-container relative z-10">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-gold font-medium uppercase tracking-[0.4em] text-xs mb-4 inline-block"
                    >
                        {t('rooms.badge')}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-4xl md:text-5xl lg:text-6xl mb-6 text-primary font-serif"
                    >
                        {t('rooms.title')} <span className="italic">&</span> {t('rooms.titleAccent')}
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="w-20 h-px bg-gold mx-auto"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {rooms.map((room, index) => (
                        <motion.div
                            key={room.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="group relative bg-white rounded-2xl overflow-hidden shadow-sm transition-all duration-700 border border-gray-100/50"
                            layout
                            style={{ willChange: 'transform, opacity' }}
                            whileHover={{
                                y: -15
                            }}
                        >
                            {/* Image Section */}
                            <div className="relative aspect-[4/5] overflow-hidden">
                                <motion.img
                                    src={room.image}
                                    alt={room.title}
                                    className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                                {/* Limited Badge */}
                                {room.roomsLeft <= 3 && (
                                    <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1.5 rounded-full flex items-center space-x-1 shadow-lg z-20 animate-pulse">
                                        <Flame className="w-3.5 h-3.5" />
                                        <span className="text-[10px] font-bold uppercase tracking-wider">
                                            {t('rooms.limitedRooms', { count: room.roomsLeft })}
                                        </span>
                                    </div>
                                )}

                                {/* Price Tag */}
                                <div className="absolute bottom-6 left-6 text-white z-20">
                                    <div className="flex items-baseline space-x-1">
                                        <span className="text-3xl font-serif font-bold text-gold">${room.price}</span>
                                        <span className="text-[10px] uppercase tracking-widest opacity-80">/ {t('rooms.night')}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="p-8 space-y-5">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-2xl font-serif text-primary group-hover:text-gold transition-colors duration-300 uppercase tracking-widest">
                                        {t(`rooms.data.${room.id}.title`)}
                                    </h3>
                                    <div className="flex items-center gap-1.5 text-premium-900/60 text-[10px] font-bold uppercase tracking-widest bg-secondary px-3 py-1.5 rounded-sm whitespace-nowrap">
                                        <User className="w-3.5 h-3.5 text-gold" />
                                        <span>{room.capacity}</span>
                                    </div>
                                </div>

                                <p className="text-premium-900/60 text-sm font-light leading-relaxed">
                                    {t(`rooms.data.${room.id}.description`)}
                                </p>

                                <div className="pt-4 flex items-center justify-between border-t border-gray-50">
                                    <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary group-hover:text-gold transition-all flex items-center group/btn">
                                        {t('rooms.details')}
                                        <ChevronRight className="w-3 h-3 ml-1 transition-transform group-hover/btn:translate-x-1" />
                                    </button>
                                    <button
                                        onClick={() => onBookNow(room.id)}
                                        className="luxury-button !py-2 !px-6 !text-[10px] shadow-gold/20"
                                    >
                                        {t('rooms.bookNow')}
                                    </button>
                                </div>
                            </div>

                            {/* Gold Border Glow */}
                            <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/30 rounded-2xl transition-all duration-500 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Rooms;
