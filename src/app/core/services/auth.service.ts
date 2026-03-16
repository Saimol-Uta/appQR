import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  user = signal<any | null>(null);

  login(username: string, password: string) {

    if (username === 'admin' && password === '123456') {

      const user = {
        id: 1,
        name: 'Administrador'
      };

      this.user.set(user);

      localStorage.setItem('user', JSON.stringify(user));

      return true;
    }

    return false;
  }

  logout() {
    this.user.set(null);
    localStorage.removeItem('user');
  }

  isLogged() {
    return !!localStorage.getItem('user');
  }

}