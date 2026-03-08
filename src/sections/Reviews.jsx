import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Star, Quote } from 'lucide-react';

const reviews = [
    {
        name: 'Alexandra Wright',
        location: 'London, UK',
        content: 'The most extraordinary resort in Goa. From the moment we arrived, we were treated like royalty. The private pool villa is a dream come true.',
        rating: 5,
        avatar: 'AW'
    },
    {
        name: 'Jean-Pierre Laurent',
        location: 'Paris, France',
        content: 'Un séjour inoubliable. L\'attention portée aux détails est incroyable. La gastronomie au restaurant Fine Dining est tout simplement mémorable.',
        rating: 5,
        avatar: 'JL'
    },
    {
        name: 'Sofia Hernandez',
        location: 'Madrid, Spain',
        content: 'El spa es absolutamente fantástico. Los tratamientos ayurvédicos me dejaron totalmente renovada. Sin duda volveremos el próximo año.',
        rating: 5,
        avatar: 'SH'
    }
];

const Reviews = () => {
    const { t } = useTranslation();

    return (
        <section id="reviews" className="bg-premium-900 py-24 text-white overflow-hidden">
            <div className="section-container relative">
                {/* Background Accent */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] -mr-48 -mt-24" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -ml-48 -mb-24" />

                <div className="relative z-10 text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-gold font-medium uppercase tracking-[0.3em] text-xs mb-4 inline-block"
                    >
                        {t('reviews.badge')}
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl md:text-5xl lg:text-6xl mb-6 font-serif"
                    >
                        {t('reviews.title')} <span className="text-gold italic">{t('reviews.titleAccent')}</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 relative group hover:border-gold/30 transition-colors"
                        >
                            <Quote className="absolute top-10 right-10 w-12 h-12 text-gold/10 group-hover:text-gold/20 transition-colors" />

                            <div className="flex space-x-1 mb-8">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                                ))}
                            </div>

                            <p className="text-white/80 text-lg font-light leading-relaxed mb-10 italic">
                                "{t(`reviews.data.${index}.content`)}"
                            </p>

                            <div className="flex items-center">
                                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-serif mr-4 border border-gold/30">
                                    {review.avatar}
                                </div>
                                <div>
                                    <h4 className="font-serif text-lg tracking-wide">{review.name}</h4>
                                    <p className="text-xs uppercase tracking-widest text-white/50">{review.location}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
