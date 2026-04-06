import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }
  isLoggIn=signal(false);
  login(){
    this.isLoggIn.set(true);
  }
  loggedOut(){
  this.isLoggIn.set(false);
  }

}
