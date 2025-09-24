import { Component, input } from '@angular/core';

@Component({
  selector: 'app-icon-sheet',
  imports: [],
  templateUrl: './icon-sheet.html',
  styleUrl: './icon-sheet.scss',
})
export class IconSheet {
  size = input<string>('24');
  stroke = input<string>('#016630');
}
