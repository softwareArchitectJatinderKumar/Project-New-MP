import { AlumniStudentProgressionComponent } from './alumni-student-progression/alumni-student-progression.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { TitleCasePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import {FormsModule ,ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FlexLayoutModule } from '@angular/flex-layout';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {ScrollingModule} from '@angular/cdk/scrolling';
import { ProgressSpinnerModule } from '../progress-spinner/progress-spinner.module';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatGridList, MatGridListModule } from '@angular/material/grid-list';
import { MatListModule } from '@angular/material/list';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import {MatCardModule,} from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import {MatDividerModule} from '@angular/material/divider';
import {MatSortModule} from '@angular/material/sort';
import { AlumniStudentProgressionPopupModule } from '../alumni-student-progression-popup/alumni-student-progression-popup.module';

const routes: Routes = [
  {
    path: '',
    component: AlumniStudentProgressionComponent,
  },
];


@NgModule({
  declarations: [
    AlumniStudentProgressionComponent
  ],
  imports: [
     CommonModule,
        RouterModule.forChild(routes),
        MatTableModule,
        MatPaginatorModule,
        MatNativeDateModule,
        TitleCasePipe,
        ProgressSpinnerModule,
        MatIconModule,
        MatRadioModule,
        MatInputModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatDialogModule,
        FormsModule,
        MatSelectModule,
        MatButtonModule,
        MatCheckboxModule,
        MatAutocompleteModule,
        FlexLayoutModule,
        MatFormFieldModule, MatInputModule, MatDatepickerModule,MatProgressBarModule,ScrollingModule,
        MatTooltipModule,
        MatGridListModule,
        MatListModule,
        MatCardModule,
        MatChipsModule,
        MatDividerModule,
        MatSortModule,
        AlumniStudentProgressionPopupModule
  ]
})
export class AlumniStudentProgressionModule { }
