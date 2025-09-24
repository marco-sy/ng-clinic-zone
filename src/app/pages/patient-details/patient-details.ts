import { Component } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ChipModule } from 'primeng/chip';
import { CommonModule } from '@angular/common';
import { IconHeart } from '../../icons/icon-heart/icon-heart';
import { IconSheet } from '../../icons/icon-sheet/icon-sheet';
import { IconPhone } from '../../icons/icon-phone/icon-phone';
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

const dataPatient = {
  numbersContact: [
    {
      type: 'Phone Number',
      number: '+34 913 123 456',
    },
  ],
};

@Component({
  selector: 'app-patient-details',
  imports: [
    IconPhone,
    IconHeart,
    IconSheet,
    CardModule,
    AvatarModule,
    ChipModule,
    ButtonModule,
    CommonModule,
    LoadingComponent
  ],
  templateUrl: './patient-details.html',
  styleUrl: './patient-details.scss',
})
export class PatientDetails {
  data = dataPatient;

  constructor(private router: Router) {
    this.router.events.subscribe((event: Event) => {
      // if (event instanceof ActivationStart) {
      //   console.log('child start ');
      // } else if (event instanceof ActivationEnd) {
      //   console.log('child end');
      // }

      
      // if (
      //   event instanceof NavigationStart ||
      //   event instanceof RouteConfigLoadStart
      // ) {
      //   console.log('start navigation');
      //   this.loading = true;
      // } else if (
      //   event instanceof NavigationEnd ||
      //   event instanceof NavigationCancel ||
      //   event instanceof NavigationError ||
      //   event instanceof RouteConfigLoadEnd
      // ) {
      //   console.log('end navigation===');
      //   this.loading = false;
      // }
    });
  }
}
