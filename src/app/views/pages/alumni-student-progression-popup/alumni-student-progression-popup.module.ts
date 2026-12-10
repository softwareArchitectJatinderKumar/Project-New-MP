import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { AlumniStudentProgressionPopupComponent } from './alumni-student-progression-popup.component';
import { MatDialogModule } from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { EditPopupComponent } from './edit-popup/edit-popup.component';
import { ProgressSpinnerModule } from '../progress-spinner/progress-spinner.module';
import { ReactiveFormsModule } from '@angular/forms';




@NgModule({
  declarations: [
    AlumniStudentProgressionPopupComponent,
    EditPopupComponent
  ],
  imports: [
    CommonModule,
    MatInputModule,
    MatSelectModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    ProgressSpinnerModule,
    ReactiveFormsModule

  ]
})
export class AlumniStudentProgressionPopupModule { }
