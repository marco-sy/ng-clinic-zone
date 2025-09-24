import { Component, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { TextareaModule } from 'primeng/textarea';

@Component({
  selector: 'app-medical-history',
  imports: [CardModule, ButtonModule, DividerModule, TextareaModule],
  templateUrl: './medical-history.html',
  styleUrl: './medical-history.scss',
})
export class MedicalHistory {
  isVisibleFieldPastMedicalHistory = signal(false);

  showFieldPastMedicalHistory() {
    this.isVisibleFieldPastMedicalHistory.set(true);
  }
  hideFieldPastMedicalHistory() {
    this.isVisibleFieldPastMedicalHistory.set(false);
  }
}
