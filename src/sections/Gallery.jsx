import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import heroImg from '../assets/images/hero.png';
import roomOceanImg from '../assets/images/room-ocean.png';
import amenitySpaImg from '../assets/images/amenity-spa.png';
import amenityDiningImg from '../assets/images/amenity-dining.png';
import roomPoolImg from '../assets/images/room-pool.png';

const Gallery = () => {
    const { t } = useTranslation();

    const galleryImages = [
        { src: heroImg, category: 'Exterior', span: 'col-span-2 row-span-2' },
        { src: roomOceanImg, category: 'Interior', span: 'col-span-1 row-span-1' },
        { src: amenitySpaImg, category: 'Wellness', span: 'col-span-1 row-span-1' },
        { src: amenityDiningImg, category: 'Dining', span: 'col-span-1 row-span-2' },
        { src: roomPoolImg, category: 'Private', span: 'col-span-1 row-span-1' },
    ];

    return (
        <section id="gallery" className="bg-white py-24 overflow-hidden">
            <div className="section-container">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-gold font-medium uppercase tracking-[0.3em] text-xs mb-4 inline-block"
                    >
                        {t('gallery.badge')}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl lg:text-6xl mb-6 text-primary font-serif"
                    >
                        {t('gallery.title')} <span className="italic">{t('gallery.titleAccent')}</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 h-[600px] md:h-[800px]">
                    {galleryImages.map((image, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: idx * 0.15, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                            className={`relative group overflow-hidden ${image.span}`}
                        >
                            <img
                                src={image.src}
                                alt={`Azure Palms Gallery ${idx + 1}`}
                                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                                <span className="text-white text-xs uppercase tracking-[0.4em] font-medium border border-white/30 px-6 py-2">
                                    {t(`gallery.categories.${image.category}`)}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
