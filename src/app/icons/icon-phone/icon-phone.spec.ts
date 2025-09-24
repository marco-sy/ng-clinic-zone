import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconPhone } from './icon-phone';

describe('IconPhone', () => {
  let component: IconPhone;
  let fixture: ComponentFixture<IconPhone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconPhone]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IconPhone);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
