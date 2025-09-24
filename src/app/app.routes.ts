import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'patient',
    loadComponent: () =>
      import('./pages/section-patient/section-patient').then(
        (m) => m.SectionPatient
      ),
    children: [
      {
        path: 'details',
        loadChildren: () =>
          import('./pages/patient-details/patient-details.routes').then(
            (c) => c.PATIENT_DETAILS_ROUTES
          ),
      },
      {
        path: 'medical-history',
        loadChildren: () =>
          import('./pages/medical-history/medical-history.routes').then(
            (c) => c.MEDICAL_HISTORY_ROUTES
          ),
      },
    ],
  },
];
