import { Component } from '@angular/core';
import {
  Router,
  RouterOutlet,
  NavigationStart,
  NavigationEnd,
  NavigationCancel,
  NavigationError,
  RouteConfigLoadStart,
  RouteConfigLoadEnd,
  Event,
  RouterLink,
  ActivationStart,
  ActivationEnd,
  ChildActivationStart,
  ChildActivationEnd,
} from '@angular/router';
import { LoadingComponent } from '../../shared/loading-component/loading-component';

@Component({
  selector: 'app-section-patient',
  imports: [LoadingComponent, RouterOutlet, RouterLink],
  templateUrl: './section-patient.html',
  styleUrl: './section-patient.scss',
})
export class SectionPatient {
  loading = false;

  constructor(private router: Router) {
    this.router.events.subscribe((event: Event) => {
      // if (event instanceof ChildActivationStart) {
      //   console.log('child start parent');
      //   this.loading = true;
      // } else if (event instanceof ChildActivationEnd) {
      //   console.log('child end parent');
      //   this.loading = false;
      // }
      if (
        event instanceof NavigationStart 
        // event instanceof RouteConfigLoadStart
      ) {
        console.log('start navigation');
        this.loading = true;
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError 
        // event instanceof RouteConfigLoadEnd
      ) {
        console.log('end navigation===');
        this.loading = false;
      }
    });
  }
}
