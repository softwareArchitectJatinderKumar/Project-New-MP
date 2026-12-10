import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumniStudentProgressionPopupComponent } from './alumni-student-progression-popup.component';

describe('AlumniStudentProgressionPopupComponent', () => {
  let component: AlumniStudentProgressionPopupComponent;
  let fixture: ComponentFixture<AlumniStudentProgressionPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AlumniStudentProgressionPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlumniStudentProgressionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
