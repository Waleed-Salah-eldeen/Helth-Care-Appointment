import { inject } from '@angular/core';
import { CanActivateFn, CanActivateChildFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn & CanActivateChildFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  
  const allowedRoles = getRolesFromRoute(route);

  if (allowedRoles.length === 0) {
    return true; 
  }

  const userRole = authService.getUserRole();
  if (userRole && allowedRoles.includes(userRole)) {
    return true;
  }

  router.navigate(['/not-found']);
  return false;
};

function getRolesFromRoute(route: ActivatedRouteSnapshot): string[] {
  let current: ActivatedRouteSnapshot | null = route;
  while (current) {
    const roles: string[] = current.data?.['roles'] || [];
    if (roles.length > 0) return roles;
    current = current.parent;
  }
  return [];
}
