import { useState } from 'react'
import './App.css'

const bookingModes = [
  {
    id: 'smart-trip',
    title: 'Smart Trip',
    description: 'See your whole trip — stays, dates, and plans — in one place.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    id: 'vibe-match',
    title: 'Vibe Match',
    description: 'Choose the vibe you want, and we\'ll find stays that match.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    id: 'local',
    title: 'Local',
    description: 'Stay with local hosts and explore real neighborhoods.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    id: 'flex',
    title: 'Flex',
    description: 'Book stays you can easily cancel or reschedule.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'micro-stay',
    title: 'Micro Stay',
    description: 'Book stays by the hour or half-day when you don\'t need a full night.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 'split-stay',
    title: 'Split Stay',
    description: 'Split one trip across multiple stays, without the hassle.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
]

const destinations = [
  { value: '', label: 'Where are you going?' },
  { value: 'paris', label: 'Paris, France' },
  { value: 'tokyo', label: 'Tokyo, Japan' },
  { value: 'new-york', label: 'New York, USA' },
  { value: 'bali', label: 'Bali, Indonesia' },
  { value: 'barcelona', label: 'Barcelona, Spain' },
  { value: 'london', label: 'London, UK' },
  { value: 'dubai', label: 'Dubai, UAE' },
  { value: 'sydney', label: 'Sydney, Australia' },
  { value: 'amsterdam', label: 'Amsterdam, Netherlands' },
  { value: 'lisbon', label: 'Lisbon, Portugal' },
  { value: 'rome', label: 'Rome, Italy' },
  { value: 'bangkok', label: 'Bangkok, Thailand' },
]

// City-specific hotel images
const parisImages = [
  'https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80', // Parisian luxury hotel
  'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?w=800&q=80', // French boutique hotel
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', // Elegant hotel room
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', // Classic hotel exterior
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', // Hotel pool
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80', // Luxury room
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', // Hotel bedroom
  'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80', // Parisian interior
  'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80', // Hotel lobby
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80', // Boutique room
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', // Modern room
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', // Elegant suite
  'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80', // Cozy room
]

const tokyoImages = [
  'https://images.unsplash.com/photo-1535827841776-24afc1e255ac?w=800&q=80', // Tokyo skyline hotel
  'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80', // Modern Tokyo hotel
  'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', // Tokyo night view
  'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800&q=80', // Japanese aesthetic
  'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=800&q=80', // Shibuya area
  'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800&q=80', // Traditional Japanese
  'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80', // Japanese garden
  'https://images.unsplash.com/photo-1590559899731-a382839e5549?w=800&q=80', // Tokyo modern interior
  'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80', // Japanese minimalist
  'https://images.unsplash.com/photo-1578469550956-0e16b69c6a3d?w=800&q=80', // Ryokan style
  'https://images.unsplash.com/photo-1554797589-7241bb691973?w=800&q=80', // Modern Japanese room
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80', // Traditional room
  'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=800&q=80', // Japanese hotel
]

const newYorkImages = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', // NYC luxury hotel
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80', // Manhattan hotel
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80', // City hotel room
  'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80', // Modern NYC hotel
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', // Luxury suite
  'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=800&q=80', // NYC skyline view
  'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80', // Urban hotel
  'https://images.unsplash.com/photo-1574643156929-51fa098b0394?w=800&q=80', // NY apartment style
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80', // Boutique hotel NYC
  'https://images.unsplash.com/photo-1565623833408-d77e39b88af6?w=800&q=80', // Manhattan view room
  'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80', // Modern hotel bed
  'https://images.unsplash.com/photo-1587213811864-46e59f6873b1?w=800&q=80', // NYC room
  'https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=800&q=80', // City hotel interior
]

const baliImages = [
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', // Bali beach resort
  'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80', // Tropical villa
  'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80', // Bali infinity pool
  'https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=800&q=80', // Bali jungle resort
  'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=800&q=80', // Beach villa
  'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80', // Ubud resort
  'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=800&q=80', // Tropical pool
  'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80', // Bali hotel pool
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', // Luxury resort
  'https://images.unsplash.com/photo-1584132905271-512c958d674a?w=800&q=80', // Rice terrace view
  'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&q=80', // Bali villa
  'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=800&q=80', // Tropical bedroom
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', // Resort exterior
]

const barcelonaImages = [
  'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80', // Barcelona hotel
  'https://images.unsplash.com/photo-1562883676-8c7feb83f09b?w=800&q=80', // Mediterranean style
  'https://images.unsplash.com/photo-1570214476695-19bd467e6f7a?w=800&q=80', // Spanish hotel
  'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?w=800&q=80', // European boutique
  'https://images.unsplash.com/photo-1590490359683-658d3d23f972?w=800&q=80', // Hotel rooftop
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80', // Boutique room
  'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80', // Spanish interior
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', // Hotel bedroom
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', // Classic hotel
  'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=800&q=80', // Rooftop pool
  'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80', // Design hotel
  'https://images.unsplash.com/photo-1586611292717-f828b167408c?w=800&q=80', // Beach hotel
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', // Elegant room
]

const londonImages = [
  'https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80', // London luxury hotel
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', // Classic British hotel
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', // Traditional hotel
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80', // Luxury suite
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80', // Boutique London
  'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?w=800&q=80', // English style room
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', // Modern room
  'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80', // Hotel lobby
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', // Classic bedroom
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', // British hotel
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', // Elegant suite
  'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80', // Interior design
  'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80', // Cozy room
]

const dubaiImages = [
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80', // Dubai luxury hotel
  'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&q=80', // Modern Dubai hotel
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80', // Luxury resort
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', // Pool hotel
  'https://images.unsplash.com/photo-1580041065738-e72023775cdc?w=800&q=80', // Dubai skyline hotel
  'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80', // Resort pool
  'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=800&q=80', // Skyline view
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80', // Luxury room
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', // Premium suite
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', // Elegant room
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', // Grand hotel
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80', // Modern room
  'https://images.unsplash.com/photo-1586611292717-f828b167408c?w=800&q=80', // Beach resort
]

const sydneyImages = [
  'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80', // Sydney harbour hotel
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', // Waterfront hotel
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', // Luxury Sydney hotel
  'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=800&q=80', // City view
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80', // Modern hotel
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80', // Boutique room
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80', // Suite
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', // Premium hotel
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', // Elegant room
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', // Modern room
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', // Hotel bedroom
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', // Classic hotel
  'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80', // Cozy room
]

const amsterdamImages = [
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', // Amsterdam canal hotel
  'https://images.unsplash.com/photo-1576675784201-0e142b423952?w=800&q=80', // Dutch hotel
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', // Canal house hotel
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80', // Boutique Amsterdam
  'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?w=800&q=80', // European style
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', // Hotel pool
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', // Modern room
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', // Hotel bedroom
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', // Elegant suite
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', // Classic hotel
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80', // Luxury room
  'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80', // Interior design
  'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80', // Cozy Dutch room
]

const lisbonImages = [
  'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80', // Lisbon hotel view
  'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=800&q=80', // Portuguese hotel
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', // Classic hotel
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80', // Boutique room
  'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?w=800&q=80', // European boutique
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', // Pool hotel
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', // Modern room
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', // Hotel bedroom
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', // Elegant room
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', // Historic hotel
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80', // Luxury suite
  'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80', // Portuguese interior
  'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80', // Cozy room
]

const romeImages = [
  'https://images.unsplash.com/photo-1555992457-b8fefdd09069?w=800&q=80', // Rome hotel
  'https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80', // Italian luxury hotel
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', // Classic Italian hotel
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80', // Boutique Rome
  'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?w=800&q=80', // European style
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', // Hotel with pool
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', // Modern room
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', // Hotel bedroom
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', // Elegant suite
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', // Historic Roman hotel
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80', // Luxury room
  'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80', // Italian interior
  'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80', // Cozy room
]

const bangkokImages = [
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80', // Bangkok luxury hotel
  'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80', // Thai resort pool
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80', // River view hotel
  'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=800&q=80', // Bangkok skyline hotel
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80', // Luxury suite
  'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80', // Elegant hotel
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80', // Boutique room
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80', // Thai luxury room
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80', // Premium room
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80', // Modern Thai room
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80', // Hotel bedroom
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80', // Classic hotel
  'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80', // Cozy room
]

const hotelsData = {
  paris: [
    { id: 1, name: 'Hôtel Plaza Athénée', location: '25 Avenue Montaigne, 8th arr.', rating: 9.4, reviews: 2847, price: 895, image: parisImages[0], amenities: ['Spa', 'Fine Dining', 'Eiffel View'] },
    { id: 2, name: 'Le Bristol Paris', location: '112 Rue du Faubourg Saint-Honoré, 8th arr.', rating: 9.5, reviews: 1923, price: 950, image: parisImages[1], amenities: ['Pool', 'Michelin Restaurant', 'Garden'] },
    { id: 3, name: 'Four Seasons George V', location: '31 Avenue George V, 8th arr.', rating: 9.6, reviews: 3156, price: 1100, image: parisImages[2], amenities: ['Spa', 'Art Collection', 'Fine Dining'] },
    { id: 4, name: 'The Ritz Paris', location: '15 Place Vendôme, 1st arr.', rating: 9.5, reviews: 2234, price: 1200, image: parisImages[3], amenities: ['Historic', 'Spa', 'Bar Hemingway'] },
    { id: 5, name: 'Shangri-La Paris', location: '10 Avenue d\'Iéna, 16th arr.', rating: 9.3, reviews: 1876, price: 780, image: parisImages[4], amenities: ['Eiffel View', 'Pool', 'Cantonese Restaurant'] },
    { id: 6, name: 'Park Hyatt Paris-Vendôme', location: '5 Rue de la Paix, 2nd arr.', rating: 9.2, reviews: 2456, price: 720, image: parisImages[5], amenities: ['Spa', 'Central', 'Modern Design'] },
    { id: 7, name: 'Mandarin Oriental Paris', location: '251 Rue Saint-Honoré, 1st arr.', rating: 9.4, reviews: 1654, price: 890, image: parisImages[6], amenities: ['Spa', 'Garden', 'Fine Dining'] },
    { id: 8, name: 'Le Meurice', location: '228 Rue de Rivoli, 1st arr.', rating: 9.3, reviews: 2987, price: 850, image: parisImages[7], amenities: ['Tuileries View', 'Spa', 'Dalí Restaurant'] },
    { id: 9, name: 'Hôtel de Crillon', location: '10 Place de la Concorde, 8th arr.', rating: 9.4, reviews: 1432, price: 920, image: parisImages[8], amenities: ['Historic', 'Pool', 'Spa'] },
    { id: 10, name: 'Maison Souquet', location: '10 Rue de Bruxelles, 9th arr.', rating: 9.1, reviews: 876, price: 320, image: parisImages[9], amenities: ['Pool', 'Hammam', 'Bar'] },
    { id: 11, name: 'Hôtel Providence', location: '90 Rue René Boulanger, 10th arr.', rating: 8.9, reviews: 1234, price: 185, image: parisImages[10], amenities: ['Cocktail Bar', 'Vintage', 'Restaurant'] },
    { id: 12, name: 'Le Pavillon des Lettres', location: '12 Rue des Saussaies, 8th arr.', rating: 9.0, reviews: 654, price: 290, image: parisImages[11], amenities: ['Boutique', 'Library', 'Central'] },
    { id: 13, name: 'Hôtel des Grands Boulevards', location: '17 Boulevard Poissonnière, 2nd arr.', rating: 8.8, reviews: 1567, price: 175, image: parisImages[12], amenities: ['Rooftop', 'Restaurant', 'Garden'] },
    { id: 14, name: 'Hôtel National des Arts et Métiers', location: '243 Rue Saint-Martin, 3rd arr.', rating: 8.9, reviews: 2134, price: 220, image: parisImages[0], amenities: ['Rooftop', 'Bar', 'Design'] },
    { id: 15, name: 'Le Pigalle', location: '9 Rue Frochot, 9th arr.', rating: 8.7, reviews: 1876, price: 165, image: parisImages[1], amenities: ['Vinyl', 'Neo-Bistro', 'Bar'] },
    { id: 16, name: 'Hôtel Bachaumont', location: '18 Rue Bachaumont, 2nd arr.', rating: 8.8, reviews: 1432, price: 195, image: parisImages[2], amenities: ['Restaurant', 'Bar', 'Central'] },
    { id: 17, name: 'Les Bains Paris', location: '7 Rue du Bourg l\'Abbé, 3rd arr.', rating: 8.9, reviews: 987, price: 280, image: parisImages[3], amenities: ['Club', 'Spa', 'Historic'] },
    { id: 18, name: 'Hôtel Monge', location: '55 Rue Monge, 5th arr.', rating: 9.0, reviews: 765, price: 210, image: parisImages[4], amenities: ['Latin Quarter', 'Boutique', 'Terrace'] },
    { id: 19, name: 'Le Narcisse Blanc', location: '19 Boulevard de la Tour-Maubourg, 7th arr.', rating: 9.1, reviews: 543, price: 340, image: parisImages[5], amenities: ['Spa', 'Eiffel View', 'Restaurant'] },
    { id: 20, name: 'Hôtel Particulier Montmartre', location: '23 Avenue Junot, 18th arr.', rating: 9.2, reviews: 432, price: 450, image: parisImages[6], amenities: ['Garden', 'Suites Only', 'Secret'] },
    { id: 21, name: 'Generator Paris', location: '9-11 Place du Colonel Fabien, 10th arr.', rating: 8.2, reviews: 5678, price: 45, image: parisImages[12], amenities: ['Social', 'Terrace', 'Budget'] },
    { id: 22, name: 'Le Relais du Louvre', location: '19 Rue des Prêtres-Saint-Germain-l\'Auxerrois, 1st arr.', rating: 8.6, reviews: 1234, price: 155, image: parisImages[7], amenities: ['Louvre View', 'Charming', 'Central'] },
    { id: 23, name: 'Hôtel Fabric', location: '31 Rue de la Folie Méricourt, 11th arr.', rating: 8.7, reviews: 1876, price: 145, image: parisImages[8], amenities: ['Industrial', 'Oberkampf', 'Design'] },
    { id: 24, name: 'MOB Hotel Paris Les Puces', location: '4-6 Rue Gambetta, Saint-Ouen', rating: 8.5, reviews: 2345, price: 95, image: parisImages[9], amenities: ['Eco', 'Rooftop', 'Restaurant'] },
    { id: 25, name: 'Hôtel Amour', location: '8 Rue de Navarin, 9th arr.', rating: 8.4, reviews: 1654, price: 135, image: parisImages[10], amenities: ['Romantic', 'Garden', 'Restaurant'] },
  ],
  tokyo: [
    { id: 101, name: 'Park Hyatt Tokyo', location: 'Shinjuku, Nishi-Shinjuku 3-7-1-2', rating: 9.4, reviews: 4156, price: 650, image: tokyoImages[0], amenities: ['Skyline View', 'Pool', 'New York Bar'] },
    { id: 102, name: 'Aman Tokyo', location: 'Otemachi Tower, Chiyoda', rating: 9.6, reviews: 1234, price: 1100, image: tokyoImages[1], amenities: ['Spa', 'Minimalist', 'Imperial Palace View'] },
    { id: 103, name: 'The Peninsula Tokyo', location: '1-8-1 Yurakucho, Chiyoda', rating: 9.5, reviews: 2876, price: 780, image: tokyoImages[2], amenities: ['Hibiya Park View', 'Spa', 'Helipad'] },
    { id: 104, name: 'Mandarin Oriental Tokyo', location: '2-1-1 Nihonbashi Muromachi, Chuo', rating: 9.4, reviews: 3421, price: 720, image: tokyoImages[3], amenities: ['Spa', 'Skyline View', 'Michelin Dining'] },
    { id: 105, name: 'The Tokyo Station Hotel', location: '1-9-1 Marunouchi, Chiyoda', rating: 9.2, reviews: 2654, price: 420, image: tokyoImages[4], amenities: ['Historic', 'Central', 'European Style'] },
    { id: 106, name: 'Hoshinoya Tokyo', location: '1-9-1 Otemachi, Chiyoda', rating: 9.5, reviews: 876, price: 750, image: tokyoImages[5], amenities: ['Onsen', 'Traditional Ryokan', 'Rooftop'] },
    { id: 107, name: 'Palace Hotel Tokyo', location: '1-1-1 Marunouchi, Chiyoda', rating: 9.3, reviews: 2134, price: 580, image: tokyoImages[6], amenities: ['Imperial Palace View', 'Spa', 'Pool'] },
    { id: 108, name: 'The Ritz-Carlton Tokyo', location: 'Tokyo Midtown, 9-7-1 Akasaka, Minato', rating: 9.3, reviews: 3567, price: 650, image: tokyoImages[7], amenities: ['Club Lounge', 'Spa', 'City View'] },
    { id: 109, name: 'Conrad Tokyo', location: '1-9-1 Higashi-Shinbashi, Minato', rating: 9.1, reviews: 2987, price: 450, image: tokyoImages[8], amenities: ['Bay View', 'Pool', 'Modern'] },
    { id: 110, name: 'Andaz Tokyo Toranomon Hills', location: '1-23-4 Toranomon, Minato', rating: 9.2, reviews: 1876, price: 520, image: tokyoImages[9], amenities: ['Rooftop Bar', 'Spa', 'Design'] },
    { id: 111, name: 'Cerulean Tower Tokyu Hotel', location: '26-1 Sakuragaokacho, Shibuya', rating: 8.9, reviews: 2345, price: 320, image: tokyoImages[10], amenities: ['Noh Theater', 'Jazz Bar', 'Shibuya View'] },
    { id: 112, name: 'Shibuya Stream Excel Hotel Tokyu', location: '3-21-3 Shibuya, Shibuya-ku', rating: 8.8, reviews: 1654, price: 195, image: tokyoImages[11], amenities: ['Modern', 'Station Access', 'Restaurant'] },
    { id: 113, name: 'The Gate Hotel Kaminarimon', location: '2-16-11 Kaminarimon, Taito', rating: 9.0, reviews: 3421, price: 185, image: tokyoImages[12], amenities: ['Senso-ji View', 'Rooftop', 'Asakusa'] },
    { id: 114, name: 'Hotel Gracery Shinjuku', location: '1-19-1 Kabukicho, Shinjuku', rating: 8.5, reviews: 5678, price: 145, image: tokyoImages[0], amenities: ['Godzilla', 'Kabukicho', 'Modern'] },
    { id: 115, name: 'TRUNK Hotel', location: '5-31 Jingumae, Shibuya', rating: 9.1, reviews: 987, price: 380, image: tokyoImages[1], amenities: ['Boutique', 'Harajuku', 'Social'] },
    { id: 116, name: 'Ace Hotel Kyoto', location: '245-2 Kurumayacho, Nakagyo-ku, Kyoto', rating: 9.0, reviews: 1234, price: 320, image: tokyoImages[2], amenities: ['Design', 'Gallery', 'Coffee'] },
    { id: 117, name: 'MUJI Hotel Ginza', location: '3-3-5 Ginza, Chuo', rating: 8.8, reviews: 2134, price: 220, image: tokyoImages[3], amenities: ['Minimalist', 'MUJI Store', 'Central'] },
    { id: 118, name: 'Claska Hotel', location: '1-3-18 Chuo, Meguro', rating: 8.7, reviews: 765, price: 175, image: tokyoImages[4], amenities: ['Design', 'Gallery', 'Rooftop'] },
    { id: 119, name: 'The Millennials Shibuya', location: '1-20-13 Jinnan, Shibuya', rating: 8.4, reviews: 3456, price: 65, image: tokyoImages[12], amenities: ['Pod Hotel', 'Co-working', 'Social'] },
    { id: 120, name: 'Nui. Hostel & Bar Lounge', location: '2-14-13 Kuramae, Taito', rating: 8.6, reviews: 4567, price: 35, image: tokyoImages[5], amenities: ['Social', 'Bar', 'Budget'] },
    { id: 121, name: 'Hotel Niwa Tokyo', location: '1-1-16 Misaki-cho, Chiyoda', rating: 8.9, reviews: 1876, price: 165, image: tokyoImages[6], amenities: ['Garden', 'Japanese Style', 'Central'] },
    { id: 122, name: 'Keio Plaza Hotel Tokyo', location: '2-2-1 Nishi-Shinjuku, Shinjuku', rating: 8.6, reviews: 5432, price: 185, image: tokyoImages[7], amenities: ['Pool', 'Multiple Restaurants', 'Large'] },
    { id: 123, name: 'Shinjuku Granbell Hotel', location: '2-14-5 Kabukicho, Shinjuku', rating: 8.5, reviews: 2345, price: 125, image: tokyoImages[8], amenities: ['Design', 'Rooftop', 'Central'] },
    { id: 124, name: 'Hotel Sunroute Plaza Shinjuku', location: '2-3-1 Yoyogi, Shibuya', rating: 8.3, reviews: 3876, price: 110, image: tokyoImages[9], amenities: ['Value', 'Station Access', 'Clean'] },
    { id: 125, name: 'Remm Roppongi', location: '7-14-4 Roppongi, Minato', rating: 8.4, reviews: 1987, price: 135, image: tokyoImages[10], amenities: ['Massage Chair', 'Modern', 'Roppongi'] },
  ],
  'new-york': [
    { id: 201, name: 'The Plaza', location: '768 Fifth Avenue, Midtown', rating: 9.3, reviews: 5421, price: 795, image: newYorkImages[0], amenities: ['Iconic', 'Central Park View', 'Palm Court'] },
    { id: 202, name: 'The St. Regis New York', location: '2 East 55th Street, Midtown', rating: 9.4, reviews: 2876, price: 850, image: newYorkImages[1], amenities: ['Butler Service', 'King Cole Bar', 'Spa'] },
    { id: 203, name: 'Mandarin Oriental New York', location: '80 Columbus Circle, Upper West Side', rating: 9.4, reviews: 2134, price: 895, image: newYorkImages[2], amenities: ['Central Park View', 'Spa', 'Pool'] },
    { id: 204, name: 'The Peninsula New York', location: '700 Fifth Avenue, Midtown', rating: 9.3, reviews: 3567, price: 750, image: newYorkImages[3], amenities: ['Rooftop Bar', 'Spa', 'Fifth Avenue'] },
    { id: 205, name: 'Four Seasons New York Downtown', location: '27 Barclay Street, Financial District', rating: 9.5, reviews: 1654, price: 695, image: newYorkImages[4], amenities: ['Pool', 'Spa', 'Modern'] },
    { id: 206, name: 'The Mark', location: '25 East 77th Street, Upper East Side', rating: 9.4, reviews: 1234, price: 920, image: newYorkImages[5], amenities: ['Jean-Georges', 'Bikes', 'Elegant'] },
    { id: 207, name: 'The Carlyle', location: '35 East 76th Street, Upper East Side', rating: 9.3, reviews: 1876, price: 780, image: newYorkImages[6], amenities: ['Café Carlyle', 'Spa', 'Classic'] },
    { id: 208, name: 'Park Hyatt New York', location: '153 West 57th Street, Midtown', rating: 9.2, reviews: 2456, price: 695, image: newYorkImages[7], amenities: ['Carnegie Hall', 'Spa', 'Library'] },
    { id: 209, name: 'The Greenwich Hotel', location: '377 Greenwich Street, Tribeca', rating: 9.4, reviews: 987, price: 850, image: newYorkImages[8], amenities: ['Pool', 'Locanda Verde', 'Tribeca'] },
    { id: 210, name: 'The NoMad Hotel', location: '1170 Broadway, NoMad', rating: 9.1, reviews: 3421, price: 395, image: newYorkImages[9], amenities: ['Library', 'Restaurant', 'Rooftop'] },
    { id: 211, name: 'The Standard High Line', location: '848 Washington Street, Meatpacking', rating: 8.8, reviews: 4567, price: 325, image: newYorkImages[10], amenities: ['Rooftop Bar', 'Hudson View', 'Trendy'] },
    { id: 212, name: 'The Bowery Hotel', location: '335 Bowery, East Village', rating: 9.0, reviews: 2345, price: 425, image: newYorkImages[11], amenities: ['Lobby Bar', 'Fireplace', 'Bohemian'] },
    { id: 213, name: 'The William Vale', location: '111 North 12th Street, Williamsburg', rating: 9.1, reviews: 2876, price: 295, image: newYorkImages[12], amenities: ['Pool', 'Skyline View', 'Brooklyn'] },
    { id: 214, name: 'PUBLIC Hotel', location: '215 Chrystie Street, Lower East Side', rating: 8.9, reviews: 3654, price: 245, image: newYorkImages[0], amenities: ['Ian Schrager', 'Rooftop', 'Modern'] },
    { id: 215, name: 'The Ludlow Hotel', location: '180 Ludlow Street, Lower East Side', rating: 8.9, reviews: 1987, price: 285, image: newYorkImages[1], amenities: ['Dirty French', 'Rooftop', 'Hip'] },
    { id: 216, name: 'citizenM New York Bowery', location: '189 Bowery, Lower East Side', rating: 8.7, reviews: 4321, price: 175, image: newYorkImages[2], amenities: ['Tech-Enabled', 'Rooftop', 'Modern'] },
    { id: 217, name: 'Arlo NoMad', location: '11 East 31st Street, NoMad', rating: 8.6, reviews: 3876, price: 165, image: newYorkImages[3], amenities: ['Rooftop', 'Compact', 'Central'] },
    { id: 218, name: 'Pod 51', location: '230 East 51st Street, Midtown East', rating: 8.3, reviews: 6543, price: 129, image: newYorkImages[12], amenities: ['Budget', 'Rooftop', 'Central'] },
    { id: 219, name: 'YOTEL New York', location: '570 Tenth Avenue, Hell\'s Kitchen', rating: 8.4, reviews: 5678, price: 145, image: newYorkImages[4], amenities: ['Robot', 'Cabin', 'Terrace'] },
    { id: 220, name: 'The Jane Hotel', location: '113 Jane Street, West Village', rating: 8.2, reviews: 4567, price: 99, image: newYorkImages[5], amenities: ['Historic', 'Cabin Rooms', 'Ballroom'] },
    { id: 221, name: 'Freehand New York', location: '23 Lexington Avenue, Gramercy', rating: 8.5, reviews: 3456, price: 155, image: newYorkImages[6], amenities: ['Social', 'Rooftop', 'Simon & The Whale'] },
    { id: 222, name: 'The High Line Hotel', location: '180 Tenth Avenue, Chelsea', rating: 8.9, reviews: 1876, price: 295, image: newYorkImages[7], amenities: ['Historic', 'Garden', 'Intelligentsia'] },
    { id: 223, name: 'Hotel 50 Bowery', location: '50 Bowery, Chinatown', rating: 8.7, reviews: 2345, price: 195, image: newYorkImages[8], amenities: ['Rooftop', 'Rice & Gold', 'Chinatown'] },
    { id: 224, name: 'Ace Hotel New York', location: '20 West 29th Street, NoMad', rating: 8.6, reviews: 4321, price: 245, image: newYorkImages[9], amenities: ['Lobby Scene', 'Breslin', 'Stumptown'] },
    { id: 225, name: 'The Maritime Hotel', location: '363 West 16th Street, Chelsea', rating: 8.5, reviews: 2134, price: 225, image: newYorkImages[10], amenities: ['Porthole Windows', 'Tao', 'Chelsea'] },
  ],
  bali: [
    { id: 301, name: 'Four Seasons Resort Bali at Sayan', location: 'Ubud, Gianyar Regency', rating: 9.6, reviews: 1892, price: 850, image: baliImages[0], amenities: ['Jungle View', 'Spa', 'Infinity Pool'] },
    { id: 302, name: 'Amandari', location: 'Kedewatan, Ubud', rating: 9.5, reviews: 654, price: 950, image: baliImages[1], amenities: ['Valley View', 'Traditional', 'Spa'] },
    { id: 303, name: 'COMO Shambhala Estate', location: 'Begawan Giri, Ubud', rating: 9.6, reviews: 876, price: 780, image: baliImages[2], amenities: ['Wellness', 'Spa', 'Jungle'] },
    { id: 304, name: 'The Mulia Bali', location: 'Nusa Dua Beach', rating: 9.4, reviews: 3421, price: 520, image: baliImages[3], amenities: ['Beachfront', 'Multiple Pools', 'Spa'] },
    { id: 305, name: 'Bulgari Resort Bali', location: 'Uluwatu, South Kuta', rating: 9.5, reviews: 1234, price: 1100, image: baliImages[4], amenities: ['Clifftop', 'Private Beach', 'Spa'] },
    { id: 306, name: 'Alila Villas Uluwatu', location: 'Uluwatu, Pecatu', rating: 9.4, reviews: 1567, price: 680, image: baliImages[5], amenities: ['Clifftop', 'Infinity Pool', 'Modern'] },
    { id: 307, name: 'The Edge Bali', location: 'Uluwatu, Pecatu', rating: 9.3, reviews: 987, price: 750, image: baliImages[6], amenities: ['Glass Pool', 'Clifftop', 'Villa'] },
    { id: 308, name: 'Mandapa, A Ritz-Carlton Reserve', location: 'Ubud, Kedewatan', rating: 9.5, reviews: 1432, price: 890, image: baliImages[7], amenities: ['River View', 'Spa', 'Rice Terraces'] },
    { id: 309, name: 'Six Senses Uluwatu', location: 'Uluwatu, Pecatu', rating: 9.4, reviews: 1123, price: 720, image: baliImages[8], amenities: ['Clifftop', 'Wellness', 'Sustainable'] },
    { id: 310, name: 'Potato Head Suites', location: 'Seminyak Beach', rating: 9.0, reviews: 2345, price: 320, image: baliImages[9], amenities: ['Beach Club', 'Design', 'Restaurants'] },
    { id: 311, name: 'W Bali Seminyak', location: 'Seminyak Beach', rating: 8.9, reviews: 3876, price: 350, image: baliImages[10], amenities: ['Beach', 'Pool', 'Woo Bar'] },
    { id: 312, name: 'The Legian Seminyak', location: 'Seminyak Beach', rating: 9.1, reviews: 1654, price: 420, image: baliImages[11], amenities: ['Beachfront', 'Sunset', 'Elegant'] },
    { id: 313, name: 'Komaneka at Bisma', location: 'Ubud, Central Bali', rating: 9.2, reviews: 1234, price: 195, image: baliImages[12], amenities: ['Rice Terrace', 'Yoga', 'Organic'] },
    { id: 314, name: 'Bisma Eight', location: 'Ubud, Jalan Bisma', rating: 8.9, reviews: 2134, price: 165, image: baliImages[0], amenities: ['Rooftop', 'Modern', 'Library'] },
    { id: 315, name: 'The Kayon Jungle Resort', location: 'Ubud, Bresela', rating: 9.1, reviews: 1876, price: 185, image: baliImages[1], amenities: ['Jungle', 'Infinity Pool', 'Spa'] },
    { id: 316, name: 'Hanging Gardens of Bali', location: 'Ubud, Payangan', rating: 9.3, reviews: 987, price: 450, image: baliImages[2], amenities: ['Iconic Pool', 'Jungle', 'Spa'] },
    { id: 317, name: 'Capella Ubud', location: 'Ubud, Keliki', rating: 9.4, reviews: 654, price: 820, image: baliImages[3], amenities: ['Tented Camp', 'Luxury', 'Nature'] },
    { id: 318, name: 'Hotel Tugu Bali', location: 'Canggu Beach', rating: 9.0, reviews: 1432, price: 280, image: baliImages[4], amenities: ['Antiques', 'Beach', 'Museum'] },
    { id: 319, name: 'The Oberoi Bali', location: 'Seminyak Beach', rating: 9.2, reviews: 2345, price: 380, image: baliImages[5], amenities: ['Beach', 'Garden', 'Classic'] },
    { id: 320, name: 'Padma Resort Legian', location: 'Legian Beach', rating: 8.8, reviews: 4567, price: 145, image: baliImages[6], amenities: ['Beach', 'Pool', 'Family'] },
    { id: 321, name: 'Alila Seminyak', location: 'Seminyak Beach', rating: 8.9, reviews: 2876, price: 195, image: baliImages[7], amenities: ['Beach', 'Modern', 'Pool'] },
    { id: 322, name: 'Maya Ubud Resort & Spa', location: 'Ubud, Peliatan', rating: 9.0, reviews: 3421, price: 175, image: baliImages[8], amenities: ['Valley View', 'Spa', 'Pools'] },
    { id: 323, name: 'Katamama Hotel', location: 'Seminyak, Potato Head', rating: 9.1, reviews: 1234, price: 285, image: baliImages[9], amenities: ['Design', 'Suites', 'Artisan'] },
    { id: 324, name: 'The Chedi Club Tanah Gajah', location: 'Ubud, Tengkulak Kaja', rating: 9.2, reviews: 765, price: 395, image: baliImages[10], amenities: ['Rice Paddies', 'Elephants', 'Spa'] },
    { id: 325, name: 'COMO Uma Canggu', location: 'Canggu, Echo Beach', rating: 9.0, reviews: 987, price: 245, image: baliImages[11], amenities: ['Surf', 'Beach Club', 'Wellness'] },
  ],
  barcelona: [
    { id: 401, name: 'Hotel Arts Barcelona', location: 'Port Olímpic, Barceloneta', rating: 9.2, reviews: 4876, price: 420, image: barcelonaImages[0], amenities: ['Sea View', 'Spa', 'Frank Gehry Fish'] },
    { id: 402, name: 'W Barcelona', location: 'Barceloneta Beach', rating: 9.0, reviews: 5678, price: 380, image: barcelonaImages[1], amenities: ['Beach', 'Rooftop', 'Eclipse Bar'] },
    { id: 403, name: 'Mandarin Oriental Barcelona', location: 'Passeig de Gràcia', rating: 9.4, reviews: 2134, price: 550, image: barcelonaImages[2], amenities: ['Spa', 'Michelin Restaurant', 'Central'] },
    { id: 404, name: 'The Serras Barcelona', location: 'Passeig de Colom, Gothic Quarter', rating: 9.2, reviews: 1654, price: 380, image: barcelonaImages[3], amenities: ['Rooftop Pool', 'Sea View', 'Design'] },
    { id: 405, name: 'El Palace Barcelona', location: 'Gran Via de les Corts Catalanes', rating: 9.1, reviews: 2876, price: 320, image: barcelonaImages[4], amenities: ['Historic', 'Spa', 'Central'] },
    { id: 406, name: 'Cotton House Hotel', location: 'Gran Via de les Corts Catalanes, Eixample', rating: 9.3, reviews: 1432, price: 295, image: barcelonaImages[5], amenities: ['Historic', 'Rooftop Pool', 'Library'] },
    { id: 407, name: 'Hotel Neri', location: 'Sant Sever, Gothic Quarter', rating: 9.1, reviews: 987, price: 280, image: barcelonaImages[6], amenities: ['Gothic', 'Rooftop', 'Boutique'] },
    { id: 408, name: 'Soho House Barcelona', location: 'Plaça del Duc de Medinaceli, Gothic Quarter', rating: 9.0, reviews: 1234, price: 320, image: barcelonaImages[7], amenities: ['Members Club', 'Pool', 'Restaurant'] },
    { id: 409, name: 'The One Barcelona', location: 'Carrer de Provença, Eixample', rating: 9.2, reviews: 1876, price: 350, image: barcelonaImages[8], amenities: ['Casa Milà View', 'Spa', 'Modern'] },
    { id: 410, name: 'Sir Victor Hotel', location: 'Passeig de Gràcia', rating: 8.9, reviews: 2345, price: 245, image: barcelonaImages[9], amenities: ['Rooftop Pool', 'Bar', 'Design'] },
    { id: 411, name: 'Hotel Praktik Bakery', location: 'Carrer de Provença, Eixample', rating: 8.8, reviews: 3654, price: 125, image: barcelonaImages[10], amenities: ['Bakery', 'Boutique', 'Central'] },
    { id: 412, name: 'Hotel Brummell', location: 'Poble Sec', rating: 8.9, reviews: 1567, price: 165, image: barcelonaImages[11], amenities: ['Pool', 'Local Vibe', 'Rooftop'] },
    { id: 413, name: 'Casa Camper Barcelona', location: 'Carrer d\'Elisabets, Raval', rating: 8.9, reviews: 2134, price: 185, image: barcelonaImages[12], amenities: ['Sustainable', 'Snack Bar', 'Design'] },
    { id: 414, name: 'Hotel Pulitzer Barcelona', location: 'Carrer de Bergara, Near Plaça Catalunya', rating: 8.7, reviews: 4321, price: 175, image: barcelonaImages[0], amenities: ['Rooftop', 'Central', 'Bar'] },
    { id: 415, name: 'Yurbban Passage Hotel', location: 'Carrer de Trafalgar, Born', rating: 8.8, reviews: 1876, price: 145, image: barcelonaImages[1], amenities: ['Rooftop Pool', 'Design', 'Bar'] },
    { id: 416, name: 'The Wittmore', location: 'Carrer de Riudarenes, Gothic Quarter', rating: 9.0, reviews: 876, price: 220, image: barcelonaImages[2], amenities: ['Boutique', 'Terrace', 'Adults Only'] },
    { id: 417, name: 'Hotel Granados 83', location: 'Carrer d\'Enric Granados, Eixample', rating: 8.8, reviews: 1654, price: 155, image: barcelonaImages[3], amenities: ['Rooftop Pool', 'Design', 'Central'] },
    { id: 418, name: 'Generator Barcelona', location: 'Carrer de Còrsega, Gràcia', rating: 8.3, reviews: 5678, price: 45, image: barcelonaImages[12], amenities: ['Social', 'Terrace', 'Budget'] },
    { id: 419, name: 'TOC Hostel Barcelona', location: 'Plaça Reial, Gothic Quarter', rating: 8.5, reviews: 4567, price: 55, image: barcelonaImages[4], amenities: ['Location', 'Rooftop', 'Social'] },
    { id: 420, name: 'Hotel Jazz', location: 'Carrer de Pelai, Near Plaça Catalunya', rating: 8.4, reviews: 6543, price: 120, image: barcelonaImages[5], amenities: ['Pool', 'Central', 'Value'] },
    { id: 421, name: 'Margot House', location: 'Passeig de Gràcia', rating: 9.1, reviews: 765, price: 195, image: barcelonaImages[6], amenities: ['Boutique', 'Restaurant', 'Terrace'] },
    { id: 422, name: 'Alexandra Barcelona Hotel', location: 'Carrer de Mallorca, Eixample', rating: 8.6, reviews: 3421, price: 135, image: barcelonaImages[7], amenities: ['Pool', 'Central', 'Classic'] },
    { id: 423, name: 'Hotel 1898', location: 'La Rambla', rating: 8.7, reviews: 2876, price: 185, image: barcelonaImages[8], amenities: ['Rooftop Pool', 'Rambla View', 'Historic'] },
    { id: 424, name: 'Almanac Barcelona', location: 'Gran Via de les Corts Catalanes', rating: 9.0, reviews: 1234, price: 265, image: barcelonaImages[9], amenities: ['Rooftop', 'Spa', 'Modern'] },
    { id: 425, name: 'The Barcelona Edition', location: 'Avinguda de Francesc Cambó, Born', rating: 9.1, reviews: 987, price: 320, image: barcelonaImages[10], amenities: ['Ian Schrager', 'Rooftop', 'Pool'] },
  ],
  london: [
    { id: 501, name: 'The Savoy', location: 'Strand, Westminster', rating: 9.4, reviews: 6123, price: 650, image: londonImages[0], amenities: ['Thames View', 'Historic', 'American Bar'] },
    { id: 502, name: 'Claridge\'s', location: 'Brook Street, Mayfair', rating: 9.5, reviews: 3876, price: 780, image: londonImages[1], amenities: ['Art Deco', 'Foyer', 'Iconic'] },
    { id: 503, name: 'The Connaught', location: 'Carlos Place, Mayfair', rating: 9.5, reviews: 2134, price: 850, image: londonImages[2], amenities: ['Helene Darroze', 'Spa', 'Elegant'] },
    { id: 504, name: 'The Ritz London', location: '150 Piccadilly, St James\'s', rating: 9.4, reviews: 4567, price: 720, image: londonImages[3], amenities: ['Palm Court', 'Casino', 'Classic'] },
    { id: 505, name: 'Rosewood London', location: '252 High Holborn, Holborn', rating: 9.3, reviews: 3421, price: 580, image: londonImages[4], amenities: ['Courtyard', 'Spa', 'Scarfes Bar'] },
    { id: 506, name: 'The Ned', location: '27 Poultry, City of London', rating: 9.1, reviews: 4876, price: 380, image: londonImages[5], amenities: ['Rooftop Pool', '9 Restaurants', 'Members Club'] },
    { id: 507, name: 'Ham Yard Hotel', location: '1 Ham Yard, Soho', rating: 9.1, reviews: 2654, price: 420, image: londonImages[6], amenities: ['Bowling', 'Rooftop', 'Theater'] },
    { id: 508, name: 'The Langham London', location: '1C Portland Place, Marylebone', rating: 9.2, reviews: 3987, price: 450, image: londonImages[7], amenities: ['Historic', 'Spa', 'Artesian Bar'] },
    { id: 509, name: 'Bulgari Hotel London', location: '171 Knightsbridge', rating: 9.4, reviews: 1654, price: 750, image: londonImages[8], amenities: ['Spa', 'Pool', 'Knightsbridge'] },
    { id: 510, name: 'Chiltern Firehouse', location: '1 Chiltern Street, Marylebone', rating: 9.2, reviews: 2345, price: 520, image: londonImages[9], amenities: ['Celebrity', 'Restaurant', 'Courtyard'] },
    { id: 511, name: 'The Hoxton Shoreditch', location: '81 Great Eastern Street, Shoreditch', rating: 8.7, reviews: 5987, price: 175, image: londonImages[10], amenities: ['Trendy', 'Lobby', 'Free WiFi'] },
    { id: 512, name: 'The Hoxton Holborn', location: '199-206 High Holborn', rating: 8.7, reviews: 4321, price: 185, image: londonImages[11], amenities: ['Central', 'Restaurant', 'Lobby'] },
    { id: 513, name: 'citizenM Tower of London', location: '40 Trinity Square, Tower Hill', rating: 8.8, reviews: 6234, price: 155, image: londonImages[12], amenities: ['Tower View', 'Modern', 'Tech'] },
    { id: 514, name: 'The Zetter Townhouse Clerkenwell', location: '49-50 St John\'s Square, Clerkenwell', rating: 9.0, reviews: 1876, price: 280, image: londonImages[0], amenities: ['Quirky', 'Cocktails', 'Boutique'] },
    { id: 515, name: 'Mondrian London', location: '20 Upper Ground, South Bank', rating: 8.9, reviews: 3654, price: 295, image: londonImages[1], amenities: ['Thames View', 'Rooftop', 'Spa'] },
    { id: 516, name: 'The Lanesborough', location: 'Hyde Park Corner', rating: 9.4, reviews: 1987, price: 850, image: londonImages[2], amenities: ['Butler', 'Spa', 'Classic'] },
    { id: 517, name: 'Shangri-La The Shard', location: '31 St Thomas Street, London Bridge', rating: 9.2, reviews: 2876, price: 520, image: londonImages[3], amenities: ['Sky Pool', 'Views', 'Gong Bar'] },
    { id: 518, name: 'Ace Hotel London Shoreditch', location: '100 Shoreditch High Street', rating: 8.6, reviews: 4567, price: 195, image: londonImages[4], amenities: ['Rooftop', 'Hoi Polloi', 'Creative'] },
    { id: 519, name: 'The Beaumont', location: '8 Balderton Street, Mayfair', rating: 9.3, reviews: 1432, price: 580, image: londonImages[5], amenities: ['Art Deco', 'Colony Grill', 'Spa'] },
    { id: 520, name: 'Town Hall Hotel', location: 'Patriot Square, Bethnal Green', rating: 8.9, reviews: 2134, price: 220, image: londonImages[6], amenities: ['Historic', 'Pool', 'East London'] },
    { id: 521, name: 'The Pilgrm', location: '25 London Street, Paddington', rating: 8.5, reviews: 3456, price: 145, image: londonImages[7], amenities: ['Boutique', 'Bar', 'Paddington'] },
    { id: 522, name: 'Generator London', location: '37 Tavistock Place, King\'s Cross', rating: 8.2, reviews: 7654, price: 35, image: londonImages[12], amenities: ['Social', 'Bar', 'Budget'] },
    { id: 523, name: 'Qbic London City', location: '42 Adler Street, Whitechapel', rating: 8.4, reviews: 3876, price: 95, image: londonImages[8], amenities: ['Eco', 'Modern', 'Value'] },
    { id: 524, name: 'South Place Hotel', location: '3 South Place, City of London', rating: 8.9, reviews: 2654, price: 245, image: londonImages[9], amenities: ['Rooftop', 'Bars', 'Modern'] },
    { id: 525, name: 'The Standard London', location: '10 Argyle Street, King\'s Cross', rating: 8.9, reviews: 1987, price: 275, image: londonImages[10], amenities: ['Rooftop', 'Brutalist', 'Library Lounge'] },
  ],
  dubai: [
    { id: 601, name: 'Burj Al Arab Jumeirah', location: 'Jumeirah Beach Road', rating: 9.6, reviews: 3876, price: 1800, image: dubaiImages[0], amenities: ['Iconic', 'Butler', 'Helipad'] },
    { id: 602, name: 'Armani Hotel Dubai', location: 'Burj Khalifa, Downtown Dubai', rating: 9.4, reviews: 2654, price: 650, image: dubaiImages[1], amenities: ['Burj Khalifa', 'Design', 'Spa'] },
    { id: 603, name: 'One&Only The Palm', location: 'Palm Jumeirah', rating: 9.5, reviews: 1876, price: 950, image: dubaiImages[2], amenities: ['Beach', 'Manor House', 'Spa'] },
    { id: 604, name: 'Four Seasons Resort Dubai at Jumeirah Beach', location: 'Jumeirah Beach', rating: 9.4, reviews: 2345, price: 720, image: dubaiImages[3], amenities: ['Beach', 'Pool', 'Spa'] },
    { id: 605, name: 'Atlantis The Palm', location: 'Crescent Road, Palm Jumeirah', rating: 8.9, reviews: 12654, price: 420, image: dubaiImages[4], amenities: ['Waterpark', 'Aquarium', 'Beach'] },
    { id: 606, name: 'Jumeirah Al Naseem', location: 'Jumeirah Beach Road', rating: 9.3, reviews: 3421, price: 550, image: dubaiImages[5], amenities: ['Beach', 'Turtle Lagoon', 'Burj View'] },
    { id: 607, name: 'Address Downtown', location: 'Sheikh Mohammed bin Rashid Boulevard', rating: 9.2, reviews: 5678, price: 380, image: dubaiImages[6], amenities: ['Burj Khalifa View', 'Pool', 'Spa'] },
    { id: 608, name: 'Address Beach Resort', location: 'JBR, The Walk', rating: 9.3, reviews: 2876, price: 420, image: dubaiImages[7], amenities: ['Infinity Pool', 'Beach', 'Sky View'] },
    { id: 609, name: 'Raffles Dubai', location: 'Sheikh Rashid Road, Wafi City', rating: 9.1, reviews: 1987, price: 320, image: dubaiImages[8], amenities: ['Pyramid', 'Spa', 'Garden'] },
    { id: 610, name: 'Palazzo Versace Dubai', location: 'Culture Village, Al Jadaf', rating: 9.0, reviews: 2134, price: 380, image: dubaiImages[9], amenities: ['Italian', 'Pool', 'Spa'] },
    { id: 611, name: 'Mandarin Oriental Jumeira', location: 'Jumeirah Beach Road', rating: 9.3, reviews: 1654, price: 480, image: dubaiImages[10], amenities: ['Beach', 'Spa', 'Fine Dining'] },
    { id: 612, name: 'Bulgari Resort Dubai', location: 'Jumeirah Bay Island', rating: 9.5, reviews: 1234, price: 850, image: dubaiImages[11], amenities: ['Island', 'Marina', 'Spa'] },
    { id: 613, name: 'Nikki Beach Resort & Spa', location: 'Pearl Jumeira', rating: 9.0, reviews: 1876, price: 350, image: dubaiImages[12], amenities: ['Beach Club', 'Pool', 'Party'] },
    { id: 614, name: 'The Ritz-Carlton Dubai', location: 'JBR, The Walk', rating: 9.2, reviews: 3456, price: 450, image: dubaiImages[0], amenities: ['Beach', 'Spa', 'Club Lounge'] },
    { id: 615, name: 'W Dubai - The Palm', location: 'Palm Jumeirah', rating: 8.9, reviews: 4321, price: 380, image: dubaiImages[1], amenities: ['Beach', 'Pool', 'Party'] },
    { id: 616, name: 'Sofitel Dubai The Palm', location: 'Palm Jumeirah, East Crescent', rating: 9.1, reviews: 2654, price: 295, image: dubaiImages[2], amenities: ['Beach', 'Pool', 'French'] },
    { id: 617, name: 'Caesars Palace Dubai', location: 'Bluewaters Island', rating: 9.0, reviews: 1987, price: 320, image: dubaiImages[3], amenities: ['Beach', 'Pool', 'Vegas Style'] },
    { id: 618, name: 'Five Palm Jumeirah', location: 'Palm Jumeirah', rating: 8.8, reviews: 5678, price: 280, image: dubaiImages[4], amenities: ['Beach', 'Pool', 'Penthouse'] },
    { id: 619, name: 'JA Beach Hotel', location: 'Jebel Ali Beach', rating: 8.9, reviews: 3876, price: 195, image: dubaiImages[5], amenities: ['Beach', 'Golf', 'Family'] },
    { id: 620, name: 'Rove Downtown', location: 'Downtown Dubai', rating: 8.5, reviews: 6543, price: 95, image: dubaiImages[12], amenities: ['Budget', 'Pool', 'Central'] },
    { id: 621, name: 'FIVE Jumeirah Village', location: 'JVC, Dubai', rating: 8.6, reviews: 4567, price: 125, image: dubaiImages[6], amenities: ['Pool', 'Social', 'Modern'] },
    { id: 622, name: 'Park Hyatt Dubai', location: 'Dubai Creek', rating: 9.1, reviews: 2876, price: 280, image: dubaiImages[7], amenities: ['Creek View', 'Spa', 'Golf'] },
    { id: 623, name: 'Jumeirah Emirates Towers', location: 'Sheikh Zayed Road', rating: 9.0, reviews: 3654, price: 245, image: dubaiImages[8], amenities: ['Business', 'Spa', 'Restaurants'] },
    { id: 624, name: 'Anantara The Palm Dubai', location: 'Palm Jumeirah, East Crescent', rating: 9.2, reviews: 2134, price: 320, image: dubaiImages[9], amenities: ['Beach', 'Spa', 'Thai'] },
    { id: 625, name: 'Kempinski Hotel Mall of the Emirates', location: 'Sheikh Zayed Road', rating: 8.9, reviews: 4321, price: 220, image: dubaiImages[10], amenities: ['Ski Dubai View', 'Mall Access', 'Pool'] },
  ],
  sydney: [
    { id: 701, name: 'Park Hyatt Sydney', location: '7 Hickson Road, The Rocks', rating: 9.5, reviews: 3987, price: 850, image: sydneyImages[0], amenities: ['Opera House View', 'Rooftop Pool', 'Spa'] },
    { id: 702, name: 'Four Seasons Hotel Sydney', location: '199 George Street, The Rocks', rating: 9.3, reviews: 2654, price: 580, image: sydneyImages[1], amenities: ['Harbour View', 'Pool', 'Spa'] },
    { id: 703, name: 'The Langham Sydney', location: '89-113 Kent Street, Millers Point', rating: 9.2, reviews: 2134, price: 420, image: sydneyImages[2], amenities: ['Pool', 'Spa', 'High Tea'] },
    { id: 704, name: 'Shangri-La Hotel Sydney', location: '176 Cumberland Street, The Rocks', rating: 9.1, reviews: 3456, price: 380, image: sydneyImages[3], amenities: ['Harbour View', 'Spa', 'Altitude Bar'] },
    { id: 705, name: 'Pier One Sydney Harbour', location: '11 Hickson Road, Walsh Bay', rating: 9.0, reviews: 2876, price: 320, image: sydneyImages[4], amenities: ['Waterfront', 'Historic', 'Bar'] },
    { id: 706, name: 'The Fullerton Hotel Sydney', location: '1 Martin Place', rating: 9.2, reviews: 1987, price: 380, image: sydneyImages[5], amenities: ['Historic', 'Spa', 'Central'] },
    { id: 707, name: 'Sofitel Sydney Darling Harbour', location: '12 Darling Drive, Darling Harbour', rating: 9.0, reviews: 4321, price: 295, image: sydneyImages[6], amenities: ['Harbour View', 'Pool', 'Modern'] },
    { id: 708, name: 'QT Sydney', location: '49 Market Street, CBD', rating: 8.9, reviews: 3654, price: 245, image: sydneyImages[7], amenities: ['Design', 'Bar', 'Gowings'] },
    { id: 709, name: 'Ovolo Woolloomooloo', location: '6 Cowper Wharf Roadway', rating: 9.1, reviews: 1876, price: 295, image: sydneyImages[8], amenities: ['Wharf', 'Free Minibar', 'Loft'] },
    { id: 710, name: 'The Old Clare Hotel', location: '1 Kensington Street, Chippendale', rating: 8.9, reviews: 2345, price: 220, image: sydneyImages[9], amenities: ['Rooftop', 'Historic', 'Kensington Street'] },
    { id: 711, name: 'Little Albion Guest House', location: '21 Little Albion Street, Surry Hills', rating: 8.8, reviews: 1654, price: 185, image: sydneyImages[10], amenities: ['Boutique', 'Heritage', 'Charming'] },
    { id: 712, name: 'Paramount House Hotel', location: '80 Commonwealth Street, Surry Hills', rating: 9.0, reviews: 1234, price: 245, image: sydneyImages[11], amenities: ['Design', 'Cinema', 'Coffee'] },
    { id: 713, name: 'The Darling at The Star', location: '80 Pyrmont Street, Pyrmont', rating: 9.1, reviews: 2876, price: 350, image: sydneyImages[12], amenities: ['Casino', 'Pool', 'Spa'] },
    { id: 714, name: 'Primus Hotel Sydney', location: '339 Pitt Street, CBD', rating: 8.9, reviews: 3421, price: 220, image: sydneyImages[0], amenities: ['Art Deco', 'Pool', 'Restaurant'] },
    { id: 715, name: 'Establishment Hotel', location: '5 Bridge Lane, CBD', rating: 8.8, reviews: 1567, price: 280, image: sydneyImages[1], amenities: ['Boutique', 'Bar', 'Dining Precinct'] },
    { id: 716, name: 'Crystalbrook Albion', location: '65 Sussex Street, CBD', rating: 8.7, reviews: 2654, price: 195, image: sydneyImages[2], amenities: ['Sustainable', 'Waterfront', 'Modern'] },
    { id: 717, name: 'Ace Hotel Sydney', location: '47-53 Wentworth Avenue, Surry Hills', rating: 8.8, reviews: 1876, price: 225, image: sydneyImages[3], amenities: ['Creative', 'Lobby', 'Rooftop'] },
    { id: 718, name: 'Hotel Palisade', location: '35 Bettington Street, Millers Point', rating: 8.6, reviews: 1234, price: 175, image: sydneyImages[4], amenities: ['Harbour View', 'Rooftop', 'Historic'] },
    { id: 719, name: 'Wake Up! Sydney Central', location: '509 Pitt Street, CBD', rating: 8.2, reviews: 6543, price: 35, image: sydneyImages[12], amenities: ['Social', 'Central', 'Budget'] },
    { id: 720, name: 'The Sydney Boulevard Hotel', location: '90 William Street, Woolloomooloo', rating: 8.5, reviews: 3876, price: 145, image: sydneyImages[5], amenities: ['Views', 'Pool', 'Value'] },
    { id: 721, name: 'Adina Apartment Hotel Sydney', location: '359 Crown Street, Surry Hills', rating: 8.6, reviews: 2987, price: 165, image: sydneyImages[6], amenities: ['Apartments', 'Pool', 'Kitchen'] },
    { id: 722, name: 'Sydney Harbour Marriott', location: '30 Pitt Street, Circular Quay', rating: 8.7, reviews: 4567, price: 275, image: sydneyImages[7], amenities: ['Harbour', 'Fitness', 'Central'] },
    { id: 723, name: 'Rydges Sydney Harbour', location: '55 George Street, The Rocks', rating: 8.5, reviews: 3654, price: 195, image: sydneyImages[8], amenities: ['Harbour View', 'Pool', 'The Rocks'] },
    { id: 724, name: 'Hyatt Regency Sydney', location: '161 Sussex Street, Darling Harbour', rating: 8.8, reviews: 5432, price: 245, image: sydneyImages[9], amenities: ['Harbour', 'Pool', 'Large'] },
    { id: 725, name: 'InterContinental Sydney', location: '117 Macquarie Street', rating: 8.9, reviews: 3876, price: 295, image: sydneyImages[10], amenities: ['Treasury', 'Club', 'Historic'] },
  ],
  amsterdam: [
    { id: 801, name: 'Waldorf Astoria Amsterdam', location: 'Herengracht 542-556', rating: 9.5, reviews: 2134, price: 650, image: amsterdamImages[0], amenities: ['Canal Houses', 'Spa', 'Michelin Restaurant'] },
    { id: 802, name: 'Conservatorium Hotel', location: 'Van Baerlestraat 27, Museum Quarter', rating: 9.4, reviews: 1876, price: 580, image: amsterdamImages[1], amenities: ['Spa', 'Museum Quarter', 'Design'] },
    { id: 803, name: 'De L\'Europe Amsterdam', location: 'Nieuwe Doelenstraat 2-14', rating: 9.4, reviews: 2654, price: 520, image: amsterdamImages[2], amenities: ['Amstel View', 'Pool', 'Fine Dining'] },
    { id: 804, name: 'Pulitzer Amsterdam', location: 'Prinsengracht 315-331, Jordaan', rating: 9.3, reviews: 3421, price: 420, image: amsterdamImages[3], amenities: ['Canal Houses', 'Garden', 'Boat'] },
    { id: 805, name: 'Hotel TwentySeven', location: 'Dam 27', rating: 9.5, reviews: 876, price: 750, image: amsterdamImages[4], amenities: ['Dam Square', 'Suites', 'Restaurant'] },
    { id: 806, name: 'The Dylan Amsterdam', location: 'Keizersgracht 384', rating: 9.2, reviews: 1654, price: 380, image: amsterdamImages[5], amenities: ['Canal', 'Garden', 'Vinkeles'] },
    { id: 807, name: 'Sofitel Legend The Grand', location: 'Oudezijds Voorburgwal 197', rating: 9.1, reviews: 2987, price: 350, image: amsterdamImages[6], amenities: ['Historic', 'Garden', 'Spa'] },
    { id: 808, name: 'InterContinental Amstel', location: 'Professor Tulpplein 1', rating: 9.2, reviews: 2345, price: 420, image: amsterdamImages[7], amenities: ['Amstel View', 'Pool', 'Classic'] },
    { id: 809, name: 'Kimpton De Witt Amsterdam', location: 'Nieuwezijds Voorburgwal 5', rating: 8.9, reviews: 3654, price: 280, image: amsterdamImages[8], amenities: ['Central', 'Bar', 'Modern'] },
    { id: 810, name: 'The Hoxton Amsterdam', location: 'Herengracht 255', rating: 8.8, reviews: 4567, price: 195, image: amsterdamImages[9], amenities: ['Canal', 'Lobby', 'Restaurant'] },
    { id: 811, name: 'Hotel V Nesplein', location: 'Nes 49', rating: 8.9, reviews: 1987, price: 175, image: amsterdamImages[10], amenities: ['Boutique', 'Central', 'Bar'] },
    { id: 812, name: 'Sir Albert Hotel', location: 'Albert Cuypstraat 2-6, De Pijp', rating: 8.9, reviews: 2134, price: 195, image: amsterdamImages[11], amenities: ['De Pijp', 'Design', 'Izakaya'] },
    { id: 813, name: 'Hotel V Fizeaustraat', location: 'Fizeaustraat 2, East', rating: 8.7, reviews: 1654, price: 145, image: amsterdamImages[12], amenities: ['Local', 'Design', 'Restaurant'] },
    { id: 814, name: 'W Amsterdam', location: 'Spuistraat 175', rating: 8.9, reviews: 3421, price: 320, image: amsterdamImages[0], amenities: ['Exchange', 'Away Spa', 'Bar'] },
    { id: 815, name: 'Andaz Amsterdam Prinsengracht', location: 'Prinsengracht 587', rating: 9.0, reviews: 2876, price: 295, image: amsterdamImages[1], amenities: ['Design', 'Library', 'Bluespoon'] },
    { id: 816, name: 'Hotel The Exchange', location: 'Damrak 50', rating: 8.5, reviews: 2654, price: 125, image: amsterdamImages[2], amenities: ['Fashion', 'Central', 'Unique'] },
    { id: 817, name: 'Lloyd Hotel', location: 'Oostelijke Handelskade 34, East', rating: 8.6, reviews: 2345, price: 135, image: amsterdamImages[3], amenities: ['Design', 'Eastern Docklands', 'Cultural'] },
    { id: 818, name: 'Morgan & Mees', location: 'Tweede Hugo de Grootstraat 2-6', rating: 8.8, reviews: 1234, price: 165, image: amsterdamImages[4], amenities: ['West', 'Restaurant', 'Local'] },
    { id: 819, name: 'The Student Hotel Amsterdam City', location: 'Wibautstraat 129', rating: 8.4, reviews: 4321, price: 95, image: amsterdamImages[5], amenities: ['Co-living', 'Social', 'Modern'] },
    { id: 820, name: 'Generator Amsterdam', location: 'Mauritskade 57, Oosterpark', rating: 8.2, reviews: 5678, price: 40, image: amsterdamImages[12], amenities: ['Social', 'Bar', 'Budget'] },
    { id: 821, name: 'ClinkNOORD', location: 'Badhuiskade 3, Noord', rating: 8.3, reviews: 6543, price: 35, image: amsterdamImages[6], amenities: ['Ferry', 'Social', 'Budget'] },
    { id: 822, name: 'DoubleTree by Hilton Amsterdam Centraal', location: 'Oosterdoksstraat 4', rating: 8.5, reviews: 4876, price: 175, image: amsterdamImages[7], amenities: ['Station', 'SkyLounge', 'Modern'] },
    { id: 823, name: 'NH Collection Amsterdam Barbizon Palace', location: 'Prins Hendrikkade 59-72', rating: 8.6, reviews: 3654, price: 195, image: amsterdamImages[8], amenities: ['Central Station', 'Chapel', 'Historic'] },
    { id: 824, name: 'Park Hotel Amsterdam', location: 'Stadhouderskade 25', rating: 8.7, reviews: 2987, price: 185, image: amsterdamImages[9], amenities: ['Leidseplein', 'MOMO', 'Park View'] },
    { id: 825, name: 'Hotel Estheréa', location: 'Singel 303-309', rating: 9.0, reviews: 1876, price: 220, image: amsterdamImages[10], amenities: ['Canal', 'Family-run', 'Classic'] },
  ],
  lisbon: [
    { id: 901, name: 'Four Seasons Hotel Ritz Lisbon', location: 'Rua Rodrigo da Fonseca 88', rating: 9.4, reviews: 2654, price: 480, image: lisbonImages[0], amenities: ['Park View', 'Spa', 'Classic'] },
    { id: 902, name: 'Bairro Alto Hotel', location: 'Praça Luís de Camões 2', rating: 9.3, reviews: 1876, price: 380, image: lisbonImages[1], amenities: ['Rooftop', 'Central', 'BAHR Restaurant'] },
    { id: 903, name: 'Memmo Alfama', location: 'Travessa das Merceeiras 27', rating: 9.2, reviews: 2134, price: 250, image: lisbonImages[2], amenities: ['River View', 'Rooftop Pool', 'Wine Bar'] },
    { id: 904, name: 'The Vintage Lisbon', location: 'Rua Rodrigo da Fonseca 2', rating: 9.1, reviews: 1654, price: 280, image: lisbonImages[3], amenities: ['Wine', 'Design', 'Terrace'] },
    { id: 905, name: 'Pestana Palace Lisboa', location: 'Rua Jau 54, Belém', rating: 9.3, reviews: 2987, price: 320, image: lisbonImages[4], amenities: ['Palace', 'Garden', 'Pool'] },
    { id: 906, name: 'Pousada de Lisboa', location: 'Praça do Comércio 31-34', rating: 9.2, reviews: 1432, price: 295, image: lisbonImages[5], amenities: ['Historic', 'River View', 'Central'] },
    { id: 907, name: 'The Lumiares', location: 'Rua do Diário de Notícias 142, Bairro Alto', rating: 9.1, reviews: 1234, price: 295, image: lisbonImages[6], amenities: ['Apartments', 'Terrace', 'Historic'] },
    { id: 908, name: 'Memmo Príncipe Real', location: 'Rua D. Pedro V 56', rating: 9.0, reviews: 1654, price: 220, image: lisbonImages[7], amenities: ['Pool', 'Garden View', 'Príncipe Real'] },
    { id: 909, name: 'AlmaLusa Baixa/Chiado', location: 'Praça do Município 21', rating: 9.0, reviews: 1876, price: 195, image: lisbonImages[8], amenities: ['Boutique', 'Portuguese', 'Central'] },
    { id: 910, name: 'Santiago de Alfama', location: 'Rua de Santiago 10-14, Alfama', rating: 9.1, reviews: 987, price: 240, image: lisbonImages[9], amenities: ['Historic', 'Terrace', 'Alfama'] },
    { id: 911, name: 'LX Boutique Hotel', location: 'Rua do Alecrim 12', rating: 8.8, reviews: 2345, price: 145, image: lisbonImages[10], amenities: ['River View', 'Rooftop', 'Boutique'] },
    { id: 912, name: '1908 Lisboa Hotel', location: 'Largo do Intendente Pina Manique 6', rating: 8.9, reviews: 1654, price: 155, image: lisbonImages[11], amenities: ['Art Nouveau', 'Intendente', 'Bar'] },
    { id: 913, name: 'Hotel Vincci Baixa', location: 'Rua do Comércio 32-38', rating: 8.6, reviews: 3421, price: 125, image: lisbonImages[12], amenities: ['Central', 'River View', 'Modern'] },
    { id: 914, name: 'The Independente Hostel & Suites', location: 'Rua de São Pedro de Alcântara 81', rating: 8.5, reviews: 4567, price: 65, image: lisbonImages[0], amenities: ['Social', 'View', 'Restaurant'] },
    { id: 915, name: 'Lisbon Destination Hostel', location: 'Rossio Station', rating: 8.7, reviews: 6543, price: 35, image: lisbonImages[12], amenities: ['Social', 'Tours', 'Central'] },
    { id: 916, name: 'Casa do Príncipe', location: 'Praça do Príncipe Real 16', rating: 8.9, reviews: 876, price: 175, image: lisbonImages[1], amenities: ['Boutique', 'Garden', 'Historic'] },
    { id: 917, name: 'Verride Palácio Santa Catarina', location: 'Rua de Santa Catarina 1', rating: 9.2, reviews: 765, price: 320, image: lisbonImages[2], amenities: ['Palace', 'River View', 'Spa'] },
    { id: 918, name: 'Dear Lisbon Palace', location: 'Praça Dom Pedro IV 59-69', rating: 8.7, reviews: 2134, price: 135, image: lisbonImages[3], amenities: ['Rossio', 'Boutique', 'Terrace'] },
    { id: 919, name: 'Torel Palace Lisbon', location: 'Rua Câmara Pestana 23', rating: 9.0, reviews: 1234, price: 195, image: lisbonImages[4], amenities: ['Pool', 'View', 'Romantic'] },
    { id: 920, name: 'Hotel Santa Justa', location: 'Rua dos Correeiros 204', rating: 8.4, reviews: 3876, price: 95, image: lisbonImages[5], amenities: ['Central', 'Modern', 'Value'] },
    { id: 921, name: 'My Story Hotel Rossio', location: 'Praça Dom Pedro IV 59', rating: 8.5, reviews: 2876, price: 110, image: lisbonImages[6], amenities: ['Central', 'Boutique', 'Value'] },
    { id: 922, name: 'The Art Gate', location: 'Rua dos Fanqueiros 290', rating: 8.6, reviews: 1654, price: 125, image: lisbonImages[7], amenities: ['Design', 'Art', 'Central'] },
    { id: 923, name: 'H10 Duque de Loulé', location: 'Avenida Duque de Loulé 81-83', rating: 8.7, reviews: 2345, price: 145, image: lisbonImages[8], amenities: ['Palace', 'Central', 'Restaurant'] },
    { id: 924, name: 'Hotel Corpo Santo', location: 'Largo do Corpo Santo 25', rating: 8.9, reviews: 1432, price: 175, image: lisbonImages[9], amenities: ['Archaeology', 'Cais do Sodré', 'Historic'] },
    { id: 925, name: 'Valverde Hotel', location: 'Avenida da Liberdade 164', rating: 9.0, reviews: 1234, price: 220, image: lisbonImages[10], amenities: ['Boutique', 'Garden', 'Av. Liberdade'] },
  ],
  rome: [
    { id: 1001, name: 'Hotel de Russie', location: 'Via del Babuino 9, Piazza del Popolo', rating: 9.4, reviews: 3421, price: 580, image: romeImages[0], amenities: ['Secret Garden', 'Spa', 'De Russie Bar'] },
    { id: 1002, name: 'Hotel Eden', location: 'Via Ludovisi 49, Via Veneto', rating: 9.5, reviews: 2134, price: 720, image: romeImages[1], amenities: ['Rooftop', 'City View', 'Il Giardino'] },
    { id: 1003, name: 'The St. Regis Rome', location: 'Via Vittorio Emanuele Orlando 3', rating: 9.4, reviews: 2876, price: 650, image: romeImages[2], amenities: ['Butler', 'Grand Salon', 'Spa'] },
    { id: 1004, name: 'Hotel Hassler Roma', location: 'Piazza della Trinità dei Monti 6', rating: 9.3, reviews: 1987, price: 750, image: romeImages[3], amenities: ['Spanish Steps', 'Imàgo', 'View'] },
    { id: 1005, name: 'Portrait Roma', location: 'Via Bocca di Leone 23', rating: 9.4, reviews: 1234, price: 680, image: romeImages[4], amenities: ['Suites', 'Terrace', 'Ferragamo'] },
    { id: 1006, name: 'J.K. Place Roma', location: 'Via di Monte d\'Oro 30', rating: 9.3, reviews: 987, price: 520, image: romeImages[5], amenities: ['Boutique', 'JKCafé', 'Design'] },
    { id: 1007, name: 'Hotel de la Ville', location: 'Via Sistina 69, Spanish Steps', rating: 9.2, reviews: 1654, price: 480, image: romeImages[6], amenities: ['Rooftop', 'Rocco Forte', 'Bar'] },
    { id: 1008, name: 'Palazzo Manfredi', location: 'Via Labicana 125, Colosseum', rating: 9.3, reviews: 876, price: 450, image: romeImages[7], amenities: ['Colosseum View', 'Aroma Restaurant', 'Intimate'] },
    { id: 1009, name: 'The First Roma Arte', location: 'Via del Vantaggio 14', rating: 9.0, reviews: 1432, price: 320, image: romeImages[8], amenities: ['Art', 'Bar', 'Central'] },
    { id: 1010, name: 'Hotel Raphael', location: 'Largo Febo 2, Piazza Navona', rating: 9.0, reviews: 2345, price: 380, image: romeImages[9], amenities: ['Rooftop Terrace', 'Ivy Covered', 'Art'] },
    { id: 1011, name: 'The Chapter Roma', location: 'Via di Santa Maria de Calderari 47', rating: 9.1, reviews: 1234, price: 220, image: romeImages[10], amenities: ['Rooftop', 'Design', 'Jewish Quarter'] },
    { id: 1012, name: 'Hotel Campo de\' Fiori', location: 'Via del Biscione 6', rating: 8.6, reviews: 3654, price: 165, image: romeImages[11], amenities: ['Rooftop Terrace', 'Location', 'Charming'] },
    { id: 1013, name: 'G-Rough', location: 'Piazza di Pasquino 69', rating: 9.0, reviews: 876, price: 280, image: romeImages[12], amenities: ['Design', 'Navona', 'Vintage'] },
    { id: 1014, name: 'Hotel Indigo Rome - St. George', location: 'Via Giulia 62', rating: 8.9, reviews: 2134, price: 195, image: romeImages[0], amenities: ['Rooftop', 'Via Giulia', 'Bar'] },
    { id: 1015, name: 'Palm Gallery Hotel', location: 'Via delle Coppelle 35', rating: 8.8, reviews: 1654, price: 175, image: romeImages[1], amenities: ['Pantheon Area', 'Art', 'Boutique'] },
    { id: 1016, name: 'Hotel Adriano', location: 'Via di Pallacorda 2', rating: 8.7, reviews: 2876, price: 155, image: romeImages[2], amenities: ['Pantheon', 'Charming', 'Central'] },
    { id: 1017, name: 'Nerva Boutique Hotel', location: 'Via Tor de\' Conti 3', rating: 8.9, reviews: 1987, price: 145, image: romeImages[3], amenities: ['Forum View', 'Rooftop', 'Boutique'] },
    { id: 1018, name: 'Hotel Santa Maria', location: 'Vicolo del Piede 2, Trastevere', rating: 8.8, reviews: 2345, price: 165, image: romeImages[4], amenities: ['Courtyard', 'Trastevere', 'Orange Trees'] },
    { id: 1019, name: 'The Beehive', location: 'Via Marghera 8, Termini', rating: 8.5, reviews: 4567, price: 55, image: romeImages[12], amenities: ['Eco', 'Garden', 'Budget'] },
    { id: 1020, name: 'Hotel Duca d\'Alba', location: 'Via Leonina 14, Monti', rating: 8.6, reviews: 3421, price: 125, image: romeImages[5], amenities: ['Monti', 'Charming', 'Central'] },
    { id: 1021, name: 'Residenza Cellini', location: 'Via Modena 5', rating: 8.7, reviews: 1876, price: 115, image: romeImages[6], amenities: ['Boutique', 'Quiet', 'Central'] },
    { id: 1022, name: 'Roma Luxus Hotel', location: 'Via Arco dei Ginnasi 21', rating: 8.9, reviews: 1234, price: 195, image: romeImages[7], amenities: ['Design', 'Central', 'Modern'] },
    { id: 1023, name: 'Hotel Modigliani', location: 'Via della Purificazione 42', rating: 8.5, reviews: 2654, price: 135, image: romeImages[8], amenities: ['Courtyard', 'Via Veneto', 'Charming'] },
    { id: 1024, name: 'Hotel Forte', location: 'Via Margutta 61', rating: 8.8, reviews: 1654, price: 175, image: romeImages[9], amenities: ['Via Margutta', 'Art Street', 'Quiet'] },
    { id: 1025, name: 'Condominio Monti', location: 'Via dei Serpenti 94, Monti', rating: 8.6, reviews: 987, price: 145, image: romeImages[10], amenities: ['Apartments', 'Monti', 'Local'] },
  ],
  bangkok: [
    { id: 1101, name: 'Mandarin Oriental Bangkok', location: '48 Oriental Avenue, Riverside', rating: 9.6, reviews: 4876, price: 520, image: bangkokImages[0], amenities: ['River View', 'Spa', 'Authors\' Wing'] },
    { id: 1102, name: 'The Siam', location: '3/2 Thanon Khao, Dusit', rating: 9.5, reviews: 1654, price: 450, image: bangkokImages[1], amenities: ['Art Deco', 'Muay Thai', 'Pool'] },
    { id: 1103, name: 'Capella Bangkok', location: '300/2 Charoenkrung Road', rating: 9.6, reviews: 987, price: 680, image: bangkokImages[2], amenities: ['River', 'Spa', 'Villas'] },
    { id: 1104, name: 'Four Seasons Hotel Bangkok', location: '155 Rajadamri Road, Pathum Wan', rating: 9.4, reviews: 2345, price: 420, image: bangkokImages[3], amenities: ['Pool', 'Spa', 'Central'] },
    { id: 1105, name: 'The Peninsula Bangkok', location: '333 Charoennakorn Road', rating: 9.4, reviews: 3421, price: 380, image: bangkokImages[4], amenities: ['River View', 'Pool', 'Shuttle Boat'] },
    { id: 1106, name: 'Rosewood Bangkok', location: '1041/38 Ploenchit Road', rating: 9.3, reviews: 1876, price: 395, image: bangkokImages[5], amenities: ['Rooftop', 'Spa', 'Design'] },
    { id: 1107, name: 'Park Hyatt Bangkok', location: '88 Wireless Road', rating: 9.2, reviews: 2654, price: 350, image: bangkokImages[6], amenities: ['Penthouse Bar', 'Spa', 'Pool'] },
    { id: 1108, name: 'The St. Regis Bangkok', location: '159 Rajadamri Road', rating: 9.3, reviews: 2134, price: 380, image: bangkokImages[7], amenities: ['Butler', 'Pool', 'Central'] },
    { id: 1109, name: 'Banyan Tree Bangkok', location: '21/100 South Sathon Road', rating: 9.1, reviews: 3654, price: 295, image: bangkokImages[8], amenities: ['Vertigo Bar', 'Spa', 'Pool'] },
    { id: 1110, name: 'Hotel Muse Bangkok', location: '55/555 Langsuan Road', rating: 9.0, reviews: 1987, price: 245, image: bangkokImages[9], amenities: ['Design', 'Speakeasy', 'Pool'] },
    { id: 1111, name: 'SO/ Bangkok', location: '2 North Sathorn Road', rating: 8.9, reviews: 2876, price: 195, image: bangkokImages[10], amenities: ['Park View', 'Design', 'Pool'] },
    { id: 1112, name: 'Siam Kempinski Hotel', location: '991/9 Rama 1 Road', rating: 9.1, reviews: 3421, price: 280, image: bangkokImages[11], amenities: ['Gardens', 'Pool', 'Siam Paragon'] },
    { id: 1113, name: 'The Okura Prestige Bangkok', location: '57 Wireless Road', rating: 9.2, reviews: 2345, price: 265, image: bangkokImages[12], amenities: ['Japanese', 'Spa', 'Pool'] },
    { id: 1114, name: 'Shangri-La Hotel Bangkok', location: '89 Soi Wat Suan Plu', rating: 9.0, reviews: 5678, price: 220, image: bangkokImages[0], amenities: ['River', 'Pool', 'Spa'] },
    { id: 1115, name: 'Anantara Siam Bangkok', location: '155 Rajadamri Road', rating: 8.9, reviews: 3876, price: 195, image: bangkokImages[1], amenities: ['Thai Design', 'Spa', 'Pool'] },
    { id: 1116, name: 'The Sukhothai Bangkok', location: '13/3 South Sathorn Road', rating: 9.0, reviews: 2654, price: 220, image: bangkokImages[2], amenities: ['Garden', 'Pool', 'Celadon'] },
    { id: 1117, name: 'The Salil Hotel Sukhumvit 57', location: '57/1 Sukhumvit Soi 57', rating: 8.8, reviews: 2134, price: 85, image: bangkokImages[3], amenities: ['Modern', 'Pool', 'Thonglor'] },
    { id: 1118, name: 'The Standard Bangkok Mahanakhon', location: '114 Naradhiwas Road', rating: 9.1, reviews: 1654, price: 245, image: bangkokImages[4], amenities: ['Sky Bar', 'Pool', 'Design'] },
    { id: 1119, name: 'Ariyasom Villa', location: '65 Sukhumvit Soi 1', rating: 9.0, reviews: 1234, price: 165, image: bangkokImages[5], amenities: ['Heritage', 'Vegetarian', 'Peaceful'] },
    { id: 1120, name: 'Lub d Silom', location: '4 Decho Road, Silom', rating: 8.4, reviews: 6543, price: 32, image: bangkokImages[12], amenities: ['Social', 'Rooftop', 'Budget'] },
    { id: 1121, name: 'Once Again Hostel', location: '22 Soi Rong Mai', rating: 8.5, reviews: 4567, price: 18, image: bangkokImages[6], amenities: ['Social', 'Garden', 'Budget'] },
    { id: 1122, name: 'Riva Surya Bangkok', location: '23 Phra Athit Road', rating: 8.8, reviews: 2345, price: 145, image: bangkokImages[7], amenities: ['River', 'Pool', 'Khao San Area'] },
    { id: 1123, name: 'Sala Rattanakosin', location: '39 Maharat Road', rating: 8.9, reviews: 1876, price: 175, image: bangkokImages[8], amenities: ['Wat Pho View', 'Rooftop', 'Old Town'] },
    { id: 1124, name: 'Ad Lib Bangkok', location: '230/5 Sukhumvit Soi 1', rating: 8.6, reviews: 2654, price: 75, image: bangkokImages[9], amenities: ['Modern', 'Pool', 'Value'] },
    { id: 1125, name: 'The Mustang Nero Hotel', location: '562/8 Sukhumvit Soi 33', rating: 8.7, reviews: 1432, price: 95, image: bangkokImages[10], amenities: ['Boutique', 'Pool', 'Phrom Phong'] },
  ],
}

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  // Smart Trip state
  const [destination, setDestination] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)
  const [showGuestPicker, setShowGuestPicker] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [vibe, setVibe] = useState('')

  const vibes = [
    { value: 'party', label: 'Party' },
    { value: 'luxury', label: 'Luxury' },
    { value: 'work-friendly', label: 'Work-Friendly' },
    { value: 'budget', label: 'Budget' },
    { value: 'quiet', label: 'Quiet' },
    { value: 'nature', label: 'Nature' }
  ]

  const handleModeSelect = (modeId) => {
    if (modeId === 'smart-trip') {
      setCurrentPage('smart-trip')
    }
    if (modeId === 'vibe-match') {
      setCurrentPage('vibe-match')
    }
  }

  const handleGoHome = () => {
    setCurrentPage('home')
    setDestination('')
    setCheckIn('')
    setCheckOut('')
    setAdults(2)
    setChildren(0)
    setInfants(0)
    setShowResults(false)
    setVibe('')
  }

  const handleSearch = () => {
    if (destination && checkIn && checkOut) {
      setShowResults(true)
      setShowGuestPicker(false)
    }
  }

  const today = new Date().toISOString().split('T')[0]
  const totalGuests = adults + children + infants

  const getGuestSummary = () => {
    const parts = []
    if (adults > 0) parts.push(`${adults} adult${adults !== 1 ? 's' : ''}`)
    if (children > 0) parts.push(`${children} child${children !== 1 ? 'ren' : ''}`)
    if (infants > 0) parts.push(`${infants} infant${infants !== 1 ? 's' : ''}`)
    return parts.join(', ') || 'Add guests'
  }

  const getDestinationLabel = (value) => {
    const dest = destinations.find(d => d.value === value)
    return dest ? dest.label : ''
  }

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const calculateNights = () => {
    if (checkIn && checkOut) {
      const diff = new Date(checkOut) - new Date(checkIn)
      return Math.ceil(diff / (1000 * 60 * 60 * 24))
    }
    return 1
  }

  const nights = calculateNights()
  const hotels = hotelsData[destination] || []
  const isSearchValid = destination && checkIn && checkOut && checkOut > checkIn

  // Home Page
  if (currentPage === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 flex flex-col">
        {/* Navigation */}
        <nav className="w-full px-6 py-5 flex items-center justify-between max-w-6xl mx-auto">
          <div className="text-2xl font-semibold tracking-tight text-gray-900">
            Book<span className="text-teal-600">it</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
              How it works
            </a>
            <button className="text-sm text-gray-900 font-medium px-4 py-2 rounded-full border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
              Sign in
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center px-6 pt-12 pb-20">
          <div className="text-center mb-14 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight mb-4">
              How do you want to book?
            </h1>
            <p className="text-lg text-gray-500">
              Choose your style. We'll tailor the experience.
            </p>
          </div>

          <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-4">
            {bookingModes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => handleModeSelect(mode.id)}
                className="group relative bg-white rounded-2xl p-6 text-left border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 hover:border-gray-200 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 group-hover:bg-teal-100 transition-colors">
                  {mode.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {mode.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {mode.description}
                </p>
                <div className="absolute top-6 right-6 text-gray-300 group-hover:text-teal-500 group-hover:translate-x-1 transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>

          <p className="mt-12 text-sm text-gray-400">
            Not sure where to start? Try <button onClick={() => handleModeSelect('smart-trip')} className="text-teal-600 hover:text-teal-700 font-medium">Smart Trip</button> — plan everything in one go.
          </p>
        </main>

        <footer className="py-6 text-center text-sm text-gray-400 border-t border-gray-100">
          © 2026 Bookit. All rights reserved.
        </footer>
      </div>
    )
  }

  // Smart Trip Page
  if (currentPage === 'smart-trip') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 flex flex-col">
        {/* Navigation */}
        <nav className="w-full px-6 py-5 flex items-center justify-between max-w-6xl mx-auto">
          <div
            className="text-2xl font-semibold tracking-tight text-gray-900 cursor-pointer"
            onClick={handleGoHome}
          >
            Book<span className="text-teal-600">it</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
              How it works
            </a>
            <button className="text-sm text-gray-900 font-medium px-4 py-2 rounded-full border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
              Sign in
            </button>
          </div>
        </nav>

        {/* Search Bar Section */}
        <div className="w-full bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-6 py-6">
            {/* Page Title */}
            <div className="mb-6">
              <button
                onClick={handleGoHome}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </button>
              <h1 className="text-2xl font-semibold text-gray-900">Smart Trip</h1>
              <p className="text-gray-500 text-sm mt-1">Plan your entire trip in one place</p>
            </div>

            {/* Search Fields */}
            <div className="flex flex-col lg:flex-row gap-3">
              {/* Destination */}
              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  Destination
                </label>
                <div className="relative">
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pr-10 text-gray-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all cursor-pointer"
                  >
                    {destinations.map((dest) => (
                      <option key={dest.value} value={dest.value}>
                        {dest.label}
                      </option>
                    ))}
                  </select>
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Check In */}
              <div className="lg:w-40">
                <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  Check in
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={today}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all cursor-pointer"
                />
              </div>

              {/* Check Out */}
              <div className="lg:w-40">
                <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  Check out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={checkIn || today}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all cursor-pointer"
                />
              </div>

              {/* Guests */}
              <div className="lg:w-48 relative">
                <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  Guests
                </label>
                <button
                  onClick={() => setShowGuestPicker(!showGuestPicker)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-left text-gray-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all flex items-center justify-between"
                >
                  <span className={totalGuests === 0 ? 'text-gray-400' : ''}>
                    {getGuestSummary()}
                  </span>
                  <svg className={`w-5 h-5 text-gray-400 transition-transform ${showGuestPicker ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Guest Picker Dropdown */}
                {showGuestPicker && (
                  <div className="absolute top-full right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-xl p-5 z-10">
                    {/* Adults */}
                    <div className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-gray-900">Adults</span>
                        <span className="text-sm text-gray-400">13+</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setAdults(Math.max(1, adults - 1))}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-300 disabled:hover:text-gray-600"
                          disabled={adults <= 1}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-6 text-center font-semibold text-gray-900">{adults}</span>
                        <button
                          onClick={() => setAdults(adults + 1)}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Children */}
                    <div className="flex items-center justify-between py-3 border-t border-gray-100">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-gray-900">Children</span>
                        <span className="text-sm text-gray-400">2–12</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setChildren(Math.max(0, children - 1))}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-300 disabled:hover:text-gray-600"
                          disabled={children <= 0}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-6 text-center font-semibold text-gray-900">{children}</span>
                        <button
                          onClick={() => setChildren(children + 1)}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Infants */}
                    <div className="flex items-center justify-between py-3 border-t border-gray-100">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-gray-900">Infants</span>
                        <span className="text-sm text-gray-400">Under 2</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setInfants(Math.max(0, infants - 1))}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-300 disabled:hover:text-gray-600"
                          disabled={infants <= 0}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-6 text-center font-semibold text-gray-900">{infants}</span>
                        <button
                          onClick={() => setInfants(infants + 1)}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Done button */}
                    <button
                      onClick={() => setShowGuestPicker(false)}
                      className="w-full mt-4 py-2.5 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors border-t border-gray-100 pt-4"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>

              {/* Search Button */}
              <div className="lg:w-auto flex items-end">
                <button
                  onClick={handleSearch}
                  disabled={!isSearchValid}
                  className={`w-full lg:w-auto px-8 py-3 rounded-xl font-medium transition-colors ${
                    isSearchValid
                      ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-600/25 hover:shadow-xl hover:shadow-teal-600/30'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 max-w-6xl mx-auto px-6 py-8 w-full">
          {!showResults ? (
            <div className="text-center text-gray-400 py-20">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="text-lg">Start by selecting your destination and dates</p>
              <p className="text-sm mt-1">We'll help you plan the perfect trip</p>
            </div>
          ) : (
            <div className="animate-fadeIn">
              {/* Results Header */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {hotels.length} stays in {getDestinationLabel(destination)}
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  {formatDate(checkIn)} – {formatDate(checkOut)} · {nights} {nights === 1 ? 'night' : 'nights'} · {getGuestSummary()}
                </p>
              </div>

              {/* Hotels Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {hotels.map((hotel) => (
                  <div
                    key={hotel.id}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group flex flex-col md:flex-row"
                  >
                    {/* Image */}
                    <div className="relative w-full md:w-48 h-48 md:h-auto flex-shrink-0 overflow-hidden">
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-5 flex flex-col">
                      <div className="flex-1">
                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-2">
                          <span className="bg-teal-600 text-white text-xs font-bold px-2 py-1 rounded">
                            {hotel.rating}
                          </span>
                          <span className="text-sm text-gray-500">
                            {hotel.rating >= 9 ? 'Exceptional' : hotel.rating >= 8.5 ? 'Excellent' : 'Very Good'} · {hotel.reviews.toLocaleString()} reviews
                          </span>
                        </div>

                        {/* Name & Location */}
                        <h3 className="font-semibold text-gray-900 text-lg mb-1 group-hover:text-teal-600 transition-colors">
                          {hotel.name}
                        </h3>
                        <p className="text-sm text-gray-500 mb-3">{hotel.location}</p>

                        {/* Amenities */}
                        <div className="flex flex-wrap gap-1.5">
                          {hotel.amenities.map((amenity, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Price */}
                      <div className="mt-4 pt-4 border-t border-gray-100 flex items-end justify-between">
                        <div>
                          <p className="text-xs text-gray-500">{nights} {nights === 1 ? 'night' : 'nights'}, {adults + children} {adults + children === 1 ? 'guest' : 'guests'}</p>
                          <p className="text-lg font-bold text-gray-900">${(hotel.price * nights).toLocaleString()}</p>
                        </div>
                        <p className="text-sm text-gray-500">${hotel.price}/night</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        <footer className="py-6 text-center text-sm text-gray-400 border-t border-gray-100">
          © 2026 Bookit. All rights reserved.
        </footer>
      </div>
    )
  }

  // Vibe Match Page
  if (currentPage === 'vibe-match') {
    const isVibeSearchValid = destination && checkIn && checkOut && checkOut > checkIn && vibe

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30 flex flex-col">
        {/* Navigation */}
        <nav className="w-full px-6 py-5 flex items-center justify-between max-w-6xl mx-auto">
          <div
            className="text-2xl font-semibold tracking-tight text-gray-900 cursor-pointer"
            onClick={handleGoHome}
          >
            Book<span className="text-teal-600">it</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
              How it works
            </a>
            <button className="text-sm text-gray-900 font-medium px-4 py-2 rounded-full border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
              Sign in
            </button>
          </div>
        </nav>

        {/* Search Bar Section */}
        <div className="w-full bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-6 py-6">
            {/* Page Title */}
            <div className="mb-6">
              <button
                onClick={handleGoHome}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </button>
              <h1 className="text-2xl font-semibold text-gray-900">Vibe Match</h1>
              <p className="text-gray-500 text-sm mt-1">Choose the vibe you want, and we'll find stays that match</p>
            </div>

            {/* Search Fields */}
            <div className="flex flex-col lg:flex-row gap-3">
              {/* Destination */}
              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  Destination
                </label>
                <div className="relative">
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pr-10 text-gray-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all cursor-pointer"
                  >
                    {destinations.map((dest) => (
                      <option key={dest.value} value={dest.value}>
                        {dest.label}
                      </option>
                    ))}
                  </select>
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Vibe */}
              <div className="lg:w-44">
                <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  Vibe
                </label>
                <div className="relative">
                  <select
                    value={vibe}
                    onChange={(e) => setVibe(e.target.value)}
                    className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pr-10 text-gray-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all cursor-pointer"
                  >
                    <option value="">Select a vibe</option>
                    {vibes.map((v) => (
                      <option key={v.value} value={v.value}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              {/* Check In */}
              <div className="lg:w-40">
                <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  Check in
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={today}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all cursor-pointer"
                />
              </div>

              {/* Check Out */}
              <div className="lg:w-40">
                <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  Check out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={checkIn || today}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all cursor-pointer"
                />
              </div>

              {/* Guests */}
              <div className="lg:w-48 relative">
                <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wide">
                  Guests
                </label>
                <button
                  onClick={() => setShowGuestPicker(!showGuestPicker)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-left text-gray-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 transition-all flex items-center justify-between"
                >
                  <span className={totalGuests === 0 ? 'text-gray-400' : ''}>
                    {getGuestSummary()}
                  </span>
                  <svg className={`w-5 h-5 text-gray-400 transition-transform ${showGuestPicker ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Guest Picker Dropdown */}
                {showGuestPicker && (
                  <div className="absolute top-full right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-xl p-5 z-10">
                    {/* Adults */}
                    <div className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-gray-900">Adults</span>
                        <span className="text-sm text-gray-400">13+</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setAdults(Math.max(1, adults - 1))}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-300 disabled:hover:text-gray-600"
                          disabled={adults <= 1}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-6 text-center font-semibold text-gray-900">{adults}</span>
                        <button
                          onClick={() => setAdults(adults + 1)}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Children */}
                    <div className="flex items-center justify-between py-3 border-t border-gray-100">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-gray-900">Children</span>
                        <span className="text-sm text-gray-400">2–12</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setChildren(Math.max(0, children - 1))}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-300 disabled:hover:text-gray-600"
                          disabled={children <= 0}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-6 text-center font-semibold text-gray-900">{children}</span>
                        <button
                          onClick={() => setChildren(children + 1)}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Infants */}
                    <div className="flex items-center justify-between py-3 border-t border-gray-100">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-gray-900">Infants</span>
                        <span className="text-sm text-gray-400">Under 2</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setInfants(Math.max(0, infants - 1))}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-300 disabled:hover:text-gray-600"
                          disabled={infants <= 0}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-6 text-center font-semibold text-gray-900">{infants}</span>
                        <button
                          onClick={() => setInfants(infants + 1)}
                          className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-teal-500 hover:text-teal-600 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Done button */}
                    <button
                      onClick={() => setShowGuestPicker(false)}
                      className="w-full mt-4 py-2.5 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors border-t border-gray-100 pt-4"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>

              {/* Search Button */}
              <div className="lg:w-auto flex items-end">
                <button
                  onClick={handleSearch}
                  disabled={!isVibeSearchValid}
                  className={`w-full lg:w-auto px-8 py-3 rounded-xl font-medium transition-colors ${
                    isVibeSearchValid
                      ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-600/25 hover:shadow-xl hover:shadow-teal-600/30'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 max-w-6xl mx-auto px-6 py-8 w-full">
          {!showResults ? (
            <div className="text-center text-gray-400 py-20">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <p className="text-lg">Select your destination, vibe, and dates</p>
              <p className="text-sm mt-1">We'll find stays that match your vibe</p>
            </div>
          ) : (
            <div className="animate-fadeIn">
              {/* Results Header */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {hotels.length} {vibes.find(v => v.value === vibe)?.label} stays in {getDestinationLabel(destination)}
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  {formatDate(checkIn)} – {formatDate(checkOut)} · {nights} {nights === 1 ? 'night' : 'nights'} · {getGuestSummary()}
                </p>
              </div>

              {/* Hotels Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {hotels.map((hotel) => (
                  <div
                    key={hotel.id}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group flex flex-col md:flex-row"
                  >
                    {/* Image */}
                    <div className="relative w-full md:w-48 h-48 md:h-auto flex-shrink-0 overflow-hidden">
                      <img
                        src={hotel.image}
                        alt={hotel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-5 flex flex-col">
                      <div className="flex-1">
                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-2">
                          <span className="bg-teal-600 text-white text-xs font-bold px-2 py-1 rounded">
                            {hotel.rating}
                          </span>
                          <span className="text-sm text-gray-500">
                            {hotel.rating >= 9 ? 'Exceptional' : hotel.rating >= 8.5 ? 'Excellent' : 'Very Good'} · {hotel.reviews.toLocaleString()} reviews
                          </span>
                        </div>

                        {/* Name & Location */}
                        <h3 className="font-semibold text-gray-900 text-lg mb-1 group-hover:text-teal-600 transition-colors">
                          {hotel.name}
                        </h3>
                        <p className="text-sm text-gray-500 mb-3">{hotel.location}</p>

                        {/* Amenities */}
                        <div className="flex flex-wrap gap-1.5">
                          {hotel.amenities.map((amenity, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Price */}
                      <div className="mt-4 pt-4 border-t border-gray-100 flex items-end justify-between">
                        <div>
                          <p className="text-xs text-gray-500">{nights} {nights === 1 ? 'night' : 'nights'}, {adults + children} {adults + children === 1 ? 'guest' : 'guests'}</p>
                          <p className="text-lg font-bold text-gray-900">${(hotel.price * nights).toLocaleString()}</p>
                        </div>
                        <p className="text-sm text-gray-500">${hotel.price}/night</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        <footer className="py-6 text-center text-sm text-gray-400 border-t border-gray-100">
          © 2026 Bookit. All rights reserved.
        </footer>
      </div>
    )
  }

  return null
}

export default App
