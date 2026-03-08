import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Location = () => {
    const { t } = useTranslation();

    return (
        <section id="location" className="bg-white py-24">
            <div className="section-container flex flex-col lg:flex-row gap-16">
                {/* Info Side */}
                <div className="w-full lg:w-1/3 mb-12 lg:mb-0">
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-gold font-medium uppercase tracking-[0.3em] text-xs mb-4 inline-block"
                    >
                        {t('location.badge')}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl text-primary font-serif mb-12"
                    >
                        {t('location.title')} <span className="italic">{t('location.titleAccent')}</span>
                    </motion.h2>

                    <div className="space-y-10">
                        {[
                            { icon: MapPin, label: t('location.labels.Address'), value: t('location.values.address') },
                            { icon: Phone, label: t('location.labels.Contact'), value: '+91 832 1234 567 / +91 987 654 3210' },
                            { icon: Mail, label: t('location.labels.Enquiries'), value: 'concierge@azurepalms.com' },
                            { icon: Clock, label: t('location.labels.Reception'), value: t('location.values.reception') },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-start space-x-6 group"
                            >
                                <div className="bg-secondary p-3 text-gold group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-[10px] uppercase tracking-[0.2em] text-premium-900/40 mb-1 font-bold">{item.label}</h4>
                                    <p className="text-premium-900/70 font-light">{item.value}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Visual/Map Placeholder Side */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full lg:w-2/3 h-[500px] bg-secondary relative overflow-hidden shadow-inner flex items-center justify-center border border-gold/10"
                >
                    {/* Simulated Map / High-end architectural rendering placeholder */}
                    <div className="absolute inset-0 bg-primary/5 opacity-50" />
                    <div className="relative text-center p-12 z-10">
                        <div className="inline-block p-10 bg-white/80 backdrop-blur-md shadow-2xl border border-gold/20 mb-8">
                            <MapPin className="w-16 h-16 text-gold mx-auto mb-4 animate-bounce" />
                            <h3 className="text-2xl font-serif text-primary mb-2 uppercase tracking-widest">{t('location.map.title')}</h3>
                            <p className="text-sm text-premium-900/50 uppercase tracking-[0.2em]">{t('location.map.subtitle')}</p>
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent hidden lg:block" />
                </motion.div>
            </div>
        </section>
    );
};

export default Location;
