import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { GlobalService } from '../../shared/services/global.service';

export const authGuard: CanActivateFn = (route, state) => {
  const globalService = inject(GlobalService);
  const router = inject(Router);
  globalService.previousUrl = route.url.toString();
  const authService = inject(AuthService);
  if(authService.isLogin()){
    return !(route.url.toString() == "login");
  }else{
    return authService.initAdministrateur().then( value => {
      if(value)
        return (route.url.toString() == "login") ? router.createUrlTree(['']) : true;
      else
        return (route.url.toString() == "login") ? true : router.createUrlTree(['login']);
    })
  }
};
