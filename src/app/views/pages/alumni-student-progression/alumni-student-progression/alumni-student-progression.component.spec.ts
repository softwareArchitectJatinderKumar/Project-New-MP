import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumniStudentProgressionComponent } from './alumni-student-progression.component';

describe('AlumniStudentProgressionComponent', () => {
  let component: AlumniStudentProgressionComponent;
  let fixture: ComponentFixture<AlumniStudentProgressionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AlumniStudentProgressionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlumniStudentProgressionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
