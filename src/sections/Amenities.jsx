import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { amenities } from '../data/rooms';

const Amenities = () => {
    const { t } = useTranslation();

    return (
        <section id="amenities" className="bg-secondary py-24 overflow-hidden">
            <div className="section-container">
                <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-gold font-medium uppercase tracking-[0.3em] text-xs mb-4 inline-block"
                        >
                            {t('amenities.badge')}
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 1.2, ease: "easeOut" }}
                            className="text-4xl md:text-5xl lg:text-7xl text-primary leading-tight font-serif"
                        >
                            {t('amenities.title')} <span className="italic font-serif">{t('amenities.titleAccent')}</span> {t('amenities.subtitle')}
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="text-premium-900/60 max-w-sm mb-4 lg:mb-12 font-light leading-relaxed"
                    >
                        {t('amenities.description')}
                    </motion.p>
                </div>

                <div className="space-y-24">
                    {amenities.map((item, index) => (
                        <div
                            key={item.id}
                            className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}
                        >
                            {/* Image Side */}
                            <motion.div
                                initial={{ opacity: 0, x: index % 2 === 1 ? 50 : -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="w-full lg:w-3/5 aspect-video relative group"
                            >
                                <div className="absolute -inset-4 border border-gold/20 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-700" />
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover relative z-10 grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl"
                                />
                            </motion.div>

                            {/* Text Side */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3, duration: 0.8 }}
                                className="w-full lg:w-2/5 space-y-8"
                            >
                                <span className="text-gold font-serif italic text-4xl leading-none">0{index + 1}</span>
                                <h3 className="text-3xl md:text-4xl text-primary font-serif uppercase tracking-widest">
                                    {t(`amenities.data.${item.id}.title`)}
                                </h3>
                                <p className="text-premium-900/60 text-lg leading-relaxed font-light">
                                    {t(`amenities.data.${item.id}.description`)}
                                </p>
                                <div className="pt-4">
                                    <ul className="space-y-4">
                                        {[t('amenities.features.services'), t('amenities.features.supervision'), t('amenities.features.sessions')].map((feature, i) => (
                                            <li key={i} className="flex items-center space-x-3 text-sm uppercase tracking-widest text-premium-900/70">
                                                <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Amenities;
