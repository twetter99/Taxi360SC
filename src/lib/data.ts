import { User, Driver, Ride, Taxi } from './types';
import { PlaceHolderImages } from './placeholder-images';

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar')?.imageUrl || '';
const driverAvatar = PlaceHolderImages.find(img => img.id === 'driver-avatar')?.imageUrl || '';

export const mockUser: User = {
  id: 'user-01',
  name: 'Elena Cruz',
  email: 'elena.cruz@email.com',
  avatarUrl: userAvatar,
  dni: '12345678A',
};

export const mockDriver: Driver = {
  id: 'driver-01',
  name: 'Javier Ríos',
  avatarUrl: driverAvatar,
  licenseNumber: 'SC-12345',
  vehicle: {
    model: 'Toyota Prius',
    plate: '1234 ABC',
  },
  rating: 4.9,
  yearsOfService: 8,
};

export const mockRides: Ride[] = [
  {
    id: 'ride-01',
    passenger: mockUser,
    driver: mockDriver,
    origin: 'Plaza de España, Santa Cruz',
    destination: 'Auditorio de Tenerife',
    date: '2024-07-20T10:30:00Z',
    fare: 7.5,
    status: 'Completado',
    rating: 5,
    feedback: '¡Excelente servicio!',
  },
  {
    id: 'ride-02',
    passenger: mockUser,
    driver: mockDriver,
    origin: 'Parque García Sanabria',
    destination: 'Playa de las Teresitas',
    date: '2024-07-18T15:00:00Z',
    fare: 15.2,
    status: 'Completado',
    rating: 4,
  },
  {
    id: 'ride-03',
    passenger: mockUser,
    driver: mockDriver,
    origin: 'Mercado Nuestra Señora de África',
    destination: 'Estación de Guaguas',
    date: '2024-07-15T09:12:00Z',
    fare: 5.8,
    status: 'Completado',
  },
];

export const mockTaxis: Taxi[] = [
    { id: 'taxi-1', driverName: 'Carlos G.', plate: '5678 XYZ', location: { lat: 28.4682, lng: -16.2546 }, status: 'libre' },
    { id: 'taxi-2', driverName: 'Lucia M.', plate: '9012 PQR', location: { lat: 28.465, lng: -16.259 }, status: 'ocupado' },
    { id: 'taxi-3', driverName: 'Miguel R.', plate: '3456 LMN', location: { lat: 28.47, lng: -16.25 }, status: 'libre' },
    { id: 'taxi-4', driverName: 'Sofia H.', plate: '7890 JKL', location: { lat: 28.46, lng: -16.26 }, status: 'reservado' },
];
