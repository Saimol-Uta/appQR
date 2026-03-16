import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  constructor(private auth: AuthService){}

  logout(){
    this.auth.logout();
    location.href="/login";
  }

}