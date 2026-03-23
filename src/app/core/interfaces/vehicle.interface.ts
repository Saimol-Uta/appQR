export interface Vehicle {
    id: number;
    plate: string;
    vin?: string;
    brand: string;
    model: string;
    year: number;
    color?: string;
    engineNumber?: string;
    chassisNumber?: string;
    mileage?: number;
    clientId: number;
    createdAt: string;
    createdBy: number;
    updatedAt?: string;
    updatedBy?: number;
}