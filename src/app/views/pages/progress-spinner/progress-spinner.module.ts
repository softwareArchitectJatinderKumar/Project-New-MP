import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressspinnerComponent } from './progressspinner/progressspinner.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PhysioHeaderComponent } from './header/header.component';
import { MatIconModule } from '@angular/material/icon';
@NgModule({
  declarations: [ProgressspinnerComponent,PhysioHeaderComponent],
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  
  exports: [ProgressspinnerComponent,PhysioHeaderComponent]
})
export class ProgressSpinnerModule { }
