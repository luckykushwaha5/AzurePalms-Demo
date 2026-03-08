import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Lock, CheckCircle2, Sparkles } from 'lucide-react';
import { useState } from 'react';

const PaymentModal = ({ isOpen, onClose, totalPrice }) => {
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleCardChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 16) val = val.slice(0, 16);
        const formatted = val.match(/.{1,4}/g)?.join(' ') || val;
        setCardNumber(formatted);
    };

    const handleExpiryChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 4) val = val.slice(0, 4);
        const formatted = val.length > 2 ? val.slice(0, 2) + '/' + val.slice(2) : val;
        setExpiry(formatted);
    };

    const handleCvvChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 3) val = val.slice(0, 3);
        setCvv(val);
    };

    const handlePay = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
        }, 2000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-primary/60 backdrop-blur-xl"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30, x: "-50%" }}
                        animate={{ opacity: 1, scale: 1, y: "-50%", x: "-50%" }}
                        exit={{ opacity: 0, scale: 0.9, y: 30, x: "-50%" }}
                        style={{ top: '50%', left: '50%' }}
                        className="fixed w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden z-[110]"
                    >
                        {isSuccess ? (
                            <div className="p-12 text-center">
                                <motion.div
                                    initial={{ scale: 0, rotate: -45 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: 'spring', damping: 10 }}
                                    className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-8 relative"
                                >
                                    <CheckCircle2 className="w-12 h-12" />
                                    <motion.div
                                        animate={{ opacity: [0, 1, 0], scale: [1, 1.5, 1] }}
                                        transition={{ repeat: Infinity, duration: 2 }}
                                        className="absolute inset-0 rounded-full border-2 border-gold/30"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="absolute -top-4 -right-4"
                                    >
                                        <Sparkles className="w-8 h-8 text-gold animate-pulse" />
                                    </motion.div>
                                </motion.div>
                                <h3 className="text-3xl font-serif text-primary mb-2">Payment Successful</h3>
                                <p className="text-gold font-medium uppercase tracking-widest text-xs mb-8">Booking Confirmed</p>

                                <div className="bg-secondary/30 rounded-2xl p-6 mb-8 border border-gray-100">
                                    <p className="text-[10px] uppercase tracking-widest text-premium-900/40 mb-1">Confirmation ID</p>
                                    <p className="text-xl font-serif text-primary tracking-widest">AZP-4821</p>
                                </div>

                                <button
                                    onClick={onClose}
                                    className="luxury-button w-full py-4 uppercase tracking-[0.3em] font-bold"
                                >
                                    Done
                                </button>
                            </div>
                        ) : (
                            <div className="p-6 md:p-10">
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <h3 className="text-2xl font-serif text-primary">Secure Payment</h3>
                                        <p className="text-[10px] text-premium-900/40 uppercase tracking-widest font-bold mt-1">Azure Palms Reservation</p>
                                    </div>
                                    <button onClick={onClose} className="text-primary/30 hover:text-primary transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>

                                <div className="bg-primary rounded-2xl p-6 text-white mb-8 relative overflow-hidden">
                                    <div className="flex justify-between items-start mb-8 relative z-10">
                                        <CreditCard className="w-8 h-8 opacity-50" />
                                        <span className="text-[10px] uppercase tracking-widest text-gold font-bold">Azure Privilege</span>
                                    </div>
                                    <div className="mb-6 relative z-10">
                                        <p className="text-[8px] uppercase tracking-widest opacity-40 mb-1">Card Number</p>
                                        <p className="text-xl tracking-[0.2em] font-light font-mono">
                                            {cardNumber || '•••• •••• •••• ••••'}
                                        </p>
                                    </div>
                                    <div className="flex space-x-8 relative z-10">
                                        <div>
                                            <p className="text-[8px] uppercase tracking-widest opacity-40 mb-1">Expiry</p>
                                            <p className="text-sm tracking-widest font-light font-mono">{expiry || 'MM/YY'}</p>
                                        </div>
                                        <div>
                                            <p className="text-[8px] uppercase tracking-widest opacity-40 mb-1">CVV</p>
                                            <p className="text-sm tracking-widest font-light font-mono">{cvv || '•••'}</p>
                                        </div>
                                    </div>
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl" />
                                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/10 rounded-full -ml-16 -mb-16 blur-2xl" />
                                </div>

                                <form onSubmit={handlePay} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] uppercase tracking-widest text-premium-900/40 font-bold ml-1">Card Details</label>
                                        <input
                                            required
                                            value={cardNumber}
                                            onChange={handleCardChange}
                                            placeholder="4242 4242 4242 4242"
                                            className="w-full bg-secondary/30 border-none py-4 px-4 text-premium-900 text-sm focus:ring-1 focus:ring-gold/30 outline-none rounded-xl tracking-widest font-mono"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <input
                                                required
                                                value={expiry}
                                                onChange={handleExpiryChange}
                                                placeholder="MM/YY"
                                                className="w-full bg-secondary/30 border-none py-4 px-4 text-premium-900 text-sm focus:ring-1 focus:ring-gold/30 outline-none rounded-xl font-mono"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <input
                                                required
                                                value={cvv}
                                                onChange={handleCvvChange}
                                                placeholder="CVV"
                                                type="password"
                                                className="w-full bg-secondary/30 border-none py-4 px-4 text-premium-900 text-sm focus:ring-1 focus:ring-gold/30 outline-none rounded-xl font-mono"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <button
                                            disabled={isProcessing}
                                            className="luxury-button w-full py-4 flex items-center justify-center space-x-3 text-sm tracking-[0.3em] font-bold"
                                        >
                                            {isProcessing ? (
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ) : (
                                                <>
                                                    <Lock size={14} className="mb-0.5" />
                                                    <span>PAY ${totalPrice} NOW</span>
                                                </>
                                            )}
                                        </button>
                                        <p className="text-center text-[8px] text-premium-900/30 uppercase tracking-[0.2em] mt-4">
                                            Encrypted with 256-bit bank-level security
                                        </p>
                                    </div>
                                </form>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default PaymentModal;
