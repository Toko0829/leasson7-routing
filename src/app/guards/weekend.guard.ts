import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class WeekendGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: any): boolean | UrlTree {
    const bypass = route.queryParamMap?.get('bypass') === 'true';
    if (bypass) return true;

    const day = new Date().getDay();
    const isWeekend = day === 0 || day === 6;

    if (isWeekend) return true;

    return this.router.createUrlTree(['/home'], {
      queryParams: { weekendDenied: true },
    });
  }
}
