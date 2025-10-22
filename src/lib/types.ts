export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  dni?: string;
};

export type Driver = {
  id: string;
  name: string;
  avatarUrl: string;
  licenseNumber: string;
  vehicle: {
    model: string;
    plate: string;
  };
  rating: number;
  yearsOfService: number;
};

export type RideStatus = 'Buscando' | 'Aceptado' | 'En Origen' | 'En Progreso' | 'Completado' | 'Cancelado';

export type Ride = {
  id: string;
  passenger: User;
  driver: Driver;
  origin: string;
  destination: string;
  date: string;
  fare: number;
  status: RideStatus;
  rating?: number;
  feedback?: string;
};

export type Taxi = {
  id: string;
  driverName: string;
  plate: string;
  location: {
    lat: number;
    lng: number;
  };
  status: 'libre' | 'ocupado' | 'reservado';
};
