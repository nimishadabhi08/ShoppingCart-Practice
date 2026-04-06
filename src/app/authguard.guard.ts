import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authguardGuard: CanActivateFn = (route, state) => {
  
  const authservice=inject(AuthService);
  const router=inject(Router);
  
  if(authservice.isLoggIn()){
  return true;
  }
  else{
    router.navigate(['/login']);
    return false
  }

};
