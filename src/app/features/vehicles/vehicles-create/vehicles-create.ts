import { Component } from '@angular/core';
import { VehiclesForm } from '../vehicles-form/vehicles-form';

@Component({
    selector: 'app-vehicles-create',
    imports: [VehiclesForm],
    templateUrl: './vehicles-create.html',
    styleUrl: './vehicles-create.css',
})
export class VehiclesCreate {}
