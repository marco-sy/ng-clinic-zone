import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconSheet } from './icon-sheet';

describe('IconSheet', () => {
  let component: IconSheet;
  let fixture: ComponentFixture<IconSheet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconSheet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IconSheet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
