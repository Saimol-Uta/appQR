import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  menu = [
    {
      label: 'Quejas y Reclamos',
      route: '/cases'
    },
    {
      label: 'Nuevo Caso',
      route: '/cases/create'
    }
  ];
}
