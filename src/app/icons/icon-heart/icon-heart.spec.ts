import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconHeart } from './icon-heart';

describe('IconHeart', () => {
  let component: IconHeart;
  let fixture: ComponentFixture<IconHeart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconHeart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IconHeart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
