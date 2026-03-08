import { useState, Suspense, lazy } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import Hero from './sections/Hero'
import Rooms from './sections/Rooms'
import RoomComparison from './sections/RoomComparison'
import Amenities from './sections/Amenities'
import Gallery from './sections/Gallery'
import Reviews from './sections/Reviews'
import Location from './sections/Location'
import Footer from './sections/Footer'
const BookingModal = lazy(() => import('./components/BookingModal'))
const PaymentModal = lazy(() => import('./components/PaymentModal'))
const FloatingBookingBar = lazy(() => import('./components/FloatingBookingBar'))
const ScrollToTop = lazy(() => import('./components/ScrollToTop'))
import ScrollProgress from './components/ScrollProgress'

function App() {
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
    const [isPreloading, setIsPreloading] = useState(true)
    const [currentBookingPrice, setCurrentBookingPrice] = useState(0)
    const [selectedRoomId, setSelectedRoomId] = useState('ocean-view-suite')
    const [initialDates, setInitialDates] = useState({ checkIn: null, checkOut: null })
    const [initialGuestsCount, setInitialGuestsCount] = useState(null)

    const openBookingModal = (roomId = 'ocean-view-suite', checkIn = null, checkOut = null, guests = null) => {
        setSelectedRoomId(roomId || 'ocean-view-suite')
        setInitialDates({ checkIn, checkOut })
        setInitialGuestsCount(guests)
        setIsBookingModalOpen(true)
    }

    const handleBookingConfirm = (price) => {
        setIsBookingModalOpen(false)
        setCurrentBookingPrice(price)
        setIsPaymentModalOpen(true)
    }

    return (
        <div className="min-h-screen bg-premium-900 relative">
            <AnimatePresence mode="wait">
                {isPreloading ? (
                    <Preloader key="preloader" onComplete={() => setIsPreloading(false)} />
                ) : (
                    <motion.div
                        key="main-content"
                        className="relative w-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.5 }}
                    >
                        <ScrollProgress />
                        <Navbar onBookNow={() => openBookingModal(null)} />
                        <main>
                            <Hero onBookNow={(roomId, checkIn, checkOut, guests) => openBookingModal(roomId, checkIn, checkOut, guests)} />
                            <Rooms onBookNow={openBookingModal} />
                            <RoomComparison />
                            <Amenities />
                            <Gallery />
                            <Reviews />
                            <Location />
                        </main>
                        <Footer />

                        <Suspense fallback={null}>
                            <BookingModal
                                isOpen={isBookingModalOpen}
                                onClose={() => setIsBookingModalOpen(false)}
                                onConfirm={handleBookingConfirm}
                                initialRoomId={selectedRoomId}
                                initialCheckIn={initialDates.checkIn}
                                initialCheckOut={initialDates.checkOut}
                                initialGuests={initialGuestsCount}
                            />
                            <PaymentModal
                                isOpen={isPaymentModalOpen}
                                onClose={() => setIsPaymentModalOpen(false)}
                                totalPrice={currentBookingPrice}
                            />
                            <FloatingBookingBar onBookNow={(roomId, checkIn, checkOut, guests) => openBookingModal(roomId, checkIn, checkOut, guests)} />
                            <ScrollToTop />
                        </Suspense>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default App
