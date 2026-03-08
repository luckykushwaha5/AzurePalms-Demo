import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Check, X, Info } from 'lucide-react';
import { rooms } from '../data/rooms';

const RoomComparison = () => {
    const { t } = useTranslation();

    const features = [
        { key: 'price', label: t('roomComparison.features.price'), format: (val) => `$${val}` },
        { key: 'capacity', label: t('roomComparison.features.capacity') },
        { key: 'hasPool', label: t('roomComparison.features.hasPool'), isBoolean: true },
        { key: 'hasOceanView', label: t('roomComparison.features.hasOceanView'), isBoolean: true },
        { key: 'hasBreakfast', label: t('roomComparison.features.hasBreakfast'), isBoolean: true },
    ];

    return (
        <section id="comparison" className="py-24 bg-white overflow-hidden">
            <div className="section-container">
                <div className="text-center mb-16">
                    <span className="text-gold font-medium uppercase tracking-[0.3em] text-xs block mb-4">{t('roomComparison.badge')}</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-primary">{t('roomComparison.title')}</h2>
                    <div className="w-24 h-1 bg-gold/30 mx-auto mt-6" />
                </div>

                <div className="overflow-x-auto pb-8">
                    <table className="w-full min-w-[800px] border-collapse">
                        <thead>
                            <tr>
                                <th className="p-6 text-left border-b border-gray-100 bg-secondary/30 rounded-tl-2xl">
                                    <div className="flex items-center text-premium-900/40 uppercase tracking-widest text-[10px] font-bold">
                                        <Info className="w-3 h-3 mr-2" />
                                        {t('roomComparison.featureBreakdown')}
                                    </div>
                                </th>
                                {rooms.map((room, idx) => (
                                    <th
                                        key={room.id}
                                        className={`p-6 text-center border-b border-gray-100 bg-secondary/10 ${idx === rooms.length - 1 ? 'rounded-tr-2xl' : ''}`}
                                    >
                                        <span className="text-primary font-serif text-xl block mb-1">{t(`rooms.data.${room.id}.title`)}</span>
                                        <span className="text-gold text-[10px] uppercase tracking-widest font-bold">{t('roomComparison.recommended')}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((feature, fIdx) => (
                                <motion.tr
                                    key={feature.key}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: fIdx * 0.1 }}
                                    className="group hover:bg-secondary/20 transition-colors"
                                >
                                    <td className="p-6 border-b border-gray-50 text-premium-900 font-light text-sm">
                                        {feature.label}
                                    </td>
                                    {rooms.map((room) => (
                                        <td key={`${room.id}-${feature.key}`} className="p-6 border-b border-gray-50 text-center">
                                            {feature.isBoolean ? (
                                                <div className="flex justify-center">
                                                    {room[feature.key] ? (
                                                        <motion.div
                                                            initial={{ scale: 0 }}
                                                            whileInView={{ scale: 1 }}
                                                            className="w-6 h-6 bg-gold/10 rounded-full flex items-center justify-center text-gold"
                                                        >
                                                            <Check className="w-4 h-4" />
                                                        </motion.div>
                                                    ) : (
                                                        <X className="w-4 h-4 text-premium-900/30" />
                                                    )}
                                                </div>
                                            ) : (
                                                <span className="text-premium-900/70 font-medium tracking-wide">
                                                    {feature.format ? feature.format(room[feature.key]) : room[feature.key]}
                                                </span>
                                            )}
                                        </td>
                                    ))}
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-premium-900/40 text-[10px] uppercase tracking-[0.2em] italic">
                        {t('roomComparison.footerNote')}
                    </p>
                </div>
            </div>
        </section>
    );
};

export default RoomComparison;
