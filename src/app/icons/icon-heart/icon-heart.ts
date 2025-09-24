import { Component, input } from '@angular/core';

@Component({
  selector: 'app-icon-heart',
  imports: [],
  templateUrl: './icon-heart.html',
  styleUrl: './icon-heart.scss',
})
export class IconHeart {
  size = input<string>('24');
  stroke = input<string>('#016630');
}
