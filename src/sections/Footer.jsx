import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="bg-white border-t border-gray-100 pt-24 pb-12 overflow-hidden">
            <div className="section-container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    {/* Brand */}
                    <div className="space-y-8">
                        <span className="text-2xl font-serif tracking-tighter text-primary uppercase">
                            AZURE <span className="text-gold">PALMS</span>
                        </span>
                        <p className="text-premium-900/50 font-light leading-relaxed max-w-xs">
                            {t('footer.description')}
                        </p>
                        <div className="flex space-x-6">
                            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, idx) => (
                                <a key={idx} href="#" className="text-premium-900/30 hover:text-gold transition-colors duration-300">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links 1 */}
                    <div className="space-y-8">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-primary">{t('footer.quickLinks.title')}</h4>
                        <ul className="space-y-4">
                            {t('footer.quickLinks.links', { returnObjects: true }).map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-premium-900/50 hover:text-gold transition-colors duration-300 font-light text-sm">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div className="space-y-8">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-primary">{t('footer.wellness.title')}</h4>
                        <ul className="space-y-4">
                            {t('footer.wellness.links', { returnObjects: true }).map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-premium-900/50 hover:text-gold transition-colors duration-300 font-light text-sm">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-8">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-primary">{t('footer.newsletter.title')}</h4>
                        <p className="text-premium-900/50 font-light text-sm leading-relaxed">
                            {t('footer.newsletter.description')}
                        </p>
                        <div className="relative group">
                            <input
                                type="email"
                                placeholder={t('footer.newsletter.placeholder')}
                                className="w-full bg-secondary border-b border-gray-200 py-3 px-1 text-[10px] tracking-[0.2em] focus:border-gold focus:outline-none transition-colors"
                            />
                            <button className="absolute right-0 top-1/2 -translate-y-1/2 text-gold group-hover:text-primary transition-colors text-[10px] font-bold tracking-widest">
                                {t('footer.newsletter.button')}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-gray-50 flex flex-col gap-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-premium-900/30 text-center md:text-left">
                            {t('footer.bottom.rights')}
                        </p>
                        <div className="flex flex-wrap justify-center space-x-8">
                            {t('footer.bottom.policies', { returnObjects: true }).map((policy) => (
                                <a key={policy} href="#" className="text-[10px] uppercase tracking-[0.2em] text-premium-900/30 hover:text-gold transition-colors">
                                    {policy}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Developer Signature */}
                    <div className="border-t border-gray-50 pt-6 text-center text-[10px] uppercase tracking-[0.2em] text-premium-900/40 font-light flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4">
                        <span>Developed by <span className="font-bold text-premium-900/60">Ashish Kushwaha</span></span>
                        <span className="hidden md:inline">•</span>
                        <a href="mailto:ashishkushwaha5161@gmail.com" className="hover:text-gold transition-colors">ashishkushwaha5161@gmail.com</a>
                        <span className="hidden md:inline">•</span>
                        <a href="mailto:ashishkushwaha5161@gmail.com" className="hover:text-gold transition-colors">Contact for website creation</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
