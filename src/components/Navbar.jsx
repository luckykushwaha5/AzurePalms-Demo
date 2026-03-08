import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onBookNow }) => {
    const { t, i18n } = useTranslation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLangOpen, setIsLangOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const languages = [
        { code: 'en', name: 'EN' },
        { code: 'fr', name: 'FR' },
        { code: 'es', name: 'ES' },
    ];

    const currentLanguage = languages.find(l => l.code === i18n.language) || languages[0];

    const navLinks = [
        { name: t('nav.rooms'), href: '#rooms' },
        { name: t('nav.amenities'), href: '#amenities' },
        { name: t('nav.gallery'), href: '#gallery' },
        { name: t('nav.reviews'), href: '#reviews' },
        { name: t('nav.location'), href: '#location' },
    ];

    const handleScrollTo = (e, targetId) => {
        e.preventDefault();
        const element = document.querySelector(targetId);
        if (element) {
            if (isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
                setTimeout(() => {
                    const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }, 300); // Wait for mobile menu exit animation
            } else {
                const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        }
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
            <div className="section-container !py-0 flex items-center justify-between">
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center"
                >
                    <span className={`text-2xl font-serif tracking-tighter ${isScrolled ? 'text-primary' : 'text-white'}`}>
                        AZURE <span className="text-gold">PALMS</span>
                    </span>
                </motion.div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center space-x-8">
                    {navLinks.map((link, index) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleScrollTo(e, link.href)}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`nav-link ${isScrolled ? 'text-premium-900' : 'text-white/90'}`}
                        >
                            {link.name}
                        </motion.a>
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden lg:flex items-center space-x-6">
                    <div className="relative">
                        <button
                            onClick={() => setIsLangOpen(!isLangOpen)}
                            className={`flex items-center space-x-1 text-sm font-medium uppercase tracking-widest ${isScrolled ? 'text-premium-900' : 'text-white'}`}
                        >
                            <Globe className="w-4 h-4 mr-1" />
                            <span>{currentLanguage.name}</span>
                            <ChevronDown className={`w-3 h-3 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                            {isLangOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute right-0 mt-3 w-32 bg-white shadow-xl border border-gray-100 py-2 rounded-sm overflow-hidden"
                                >
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => {
                                                i18n.changeLanguage(lang.code);
                                                setIsLangOpen(false);
                                            }}
                                            className="w-full text-left px-4 py-2 text-xs font-medium uppercase tracking-widest text-premium-900 hover:bg-gold/10 hover:text-gold transition-colors"
                                        >
                                            {lang.name}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onBookNow}
                        className="luxury-button !py-2 !text-xs"
                    >
                        {t('nav.bookNow')}
                    </motion.button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? (
                        <X className={isScrolled ? 'text-primary' : 'text-white'} />
                    ) : (
                        <Menu className={isScrolled ? 'text-primary' : 'text-white'} />
                    )}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white overflow-hidden border-b border-gray-100"
                    >
                        <div className="px-6 py-8 space-y-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleScrollTo(e, link.href)}
                                    className="block text-lg font-serif text-premium-900 hover:text-gold transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="pt-4 flex items-center justify-between border-t border-gray-100">
                                <div className="flex space-x-4">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => i18n.changeLanguage(lang.code)}
                                            className={`text-sm font-medium uppercase tracking-widest ${i18n.language === lang.code ? 'text-gold underline underline-offset-4' : 'text-gray-400'}`}
                                        >
                                            {lang.name}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    onClick={onBookNow}
                                    className="luxury-button !py-2 !px-6 !text-xs"
                                >
                                    {t('nav.bookNow')}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
