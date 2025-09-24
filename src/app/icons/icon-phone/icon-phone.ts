import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'app-icon-phone',
  imports: [],
  templateUrl: './icon-phone.html',
  styleUrl: './icon-phone.scss',
})
export class IconPhone {
  size = input<string>('24');
  stroke = input<string>('#016630');
}
