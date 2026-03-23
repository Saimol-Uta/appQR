import { Vehicle } from '../interfaces/vehicle.interface';

export const VEHICLES: Vehicle[] = [
    {
        id: 1,
        plate: 'ABC-1234',
        vin: 'VIN00123456789',
        brand: 'Chevrolet',
        model: 'Captiva',
        year: 2024,
        color: 'Blanco',
        mileage: 15000,
        clientId: 1,
        createdAt: '2026-03-05T09:45:00',
        createdBy: 1
    },
    {
        id: 2,
        plate: 'XYZ-5678',
        vin: 'VIN00987654321',
        brand: 'Kia',
        model: 'Sportage',
        year: 2023,
        color: 'Gris',
        mileage: 22000,
        clientId: 2,
        createdAt: '2026-03-06T11:10:00',
        createdBy: 2
    }
];