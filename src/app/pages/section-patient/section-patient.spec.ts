import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionPatient } from './section-patient';

describe('SectionPatient', () => {
  let component: SectionPatient;
  let fixture: ComponentFixture<SectionPatient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionPatient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionPatient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
