import { isWeekend, eachDayOfInterval } from 'date-fns';

/**
 * Calculates the booking price breakdown.
 * 
 * @param {number} basePrice - The per-night price of the room.
 * @param {Date} startDate - Check-in date.
 * @param {Date} endDate - Check-out date.
 * @param {number} guestCount - Number of guests.
 * @param {number} baseCapacity - The included base capacity of the room before extra fees apply.
 * @returns {Object} Pricing breakdown and total.
 */
export const calculateBookingPrice = (basePrice, startDate, endDate, guestCount, baseCapacity = 2) => {
    if (!basePrice || !startDate || !endDate) return null;

    const days = eachDayOfInterval({ start: startDate, end: endDate });
    const nights = days.length - 1;
    const weekendNights = days.slice(0, -1).filter(date => isWeekend(date)).length;

    const roomTotal = basePrice * nights;
    const weekendSurcharge = weekendNights * 50;

    const extraGuests = Math.max(0, guestCount - baseCapacity);
    const additionalGuestFee = extraGuests * 30 * nights;

    return {
        nights,
        weekendNights,
        basePrice,
        roomTotal,
        weekendSurcharge,
        additionalGuestFee,
        total: roomTotal + weekendSurcharge + additionalGuestFee
    };
};
