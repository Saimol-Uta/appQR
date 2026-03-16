import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
 username = '';
  password = '';
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ){}

  login(){

    const ok = this.auth.login(this.username,this.password);

    if(ok){
      this.router.navigate(['/cases']);
    }else{
      this.error = 'Credenciales incorrectas';
    }

  }

}
