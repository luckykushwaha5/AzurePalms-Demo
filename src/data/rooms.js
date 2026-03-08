import heroImg from '../assets/images/hero.png';
import roomOceanImg from '../assets/images/room-ocean.png';
import amenitySpaImg from '../assets/images/amenity-spa.png';
import amenityDiningImg from '../assets/images/amenity-dining.png';
import roomPoolImg from '../assets/images/room-pool.png';

export const rooms = [
    {
        id: 'ocean-view-suite',
        title: 'Ocean View Suite',
        description: 'Breathe in the salty sea air and enjoy panoramic views of the Arabian Sea from your private balcony. Pure bliss.',
        price: 550,
        capacity: '2 Guests',
        roomsLeft: 2,
        image: roomOceanImg,
        features: ['Panoramic View', 'Private Balcony', 'Marble Bathroom', 'Mini Bar'],
        hasPool: false,
        hasOceanView: true,
        hasBreakfast: true
    },
    {
        id: 'garden-villa',
        title: 'Garden Villa',
        description: 'A serene sanctuary nestled amidst lush tropical gardens. Features an outdoor rain shower and a private shaded patio.',
        price: 450,
        capacity: '2 Guests',
        roomsLeft: 5,
        image: amenitySpaImg, // Using spa image as a garden substitute for now
        features: ['Tropical Garden View', 'Rain Shower', 'Outdoor Patio', 'Peaceful'],
        hasPool: false,
        hasOceanView: false,
        hasBreakfast: true
    },
    {
        id: 'private-pool-villa',
        title: 'Private Pool Villa',
        description: 'The ultimate in privacy and luxury. Enjoy your own infinity pool, personal butler service, and exclusive access.',
        price: 950,
        capacity: '3 Guests',
        roomsLeft: 3,
        image: roomPoolImg,
        features: ['Private Infinity Pool', 'Personal Butler', 'Exclusive Access', 'Sun Deck'],
        hasPool: true,
        hasOceanView: true,
        hasBreakfast: true
    },
];

export const amenities = [
    {
        id: 'pool',
        title: 'Infinity Pool',
        description: 'Relax in our temperature-controlled infinity pool overlooking the ocean.',
        image: heroImg,
    },
    {
        id: 'spa',
        title: 'Wellness Spa',
        description: 'Experience ancient Ayurvedic treatments in a modern, tranquil setting.',
        image: amenitySpaImg,
    },
    {
        id: 'dining',
        title: 'Fine Dining',
        description: 'Enjoy world-class cuisine prepared by Michelin-starred chefs.',
        image: amenityDiningImg,
    },
];
