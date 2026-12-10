import {ChangeDetectionStrategy, Component,OnInit} from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';



@Component({
  selector: 'app-alumni-student-progression-popup',
  templateUrl: './alumni-student-progression-popup.component.html',
  styleUrls: ['./alumni-student-progression-popup.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlumniStudentProgressionPopupComponent implements OnInit {

  value: string = '';
  proofStatus: string = '';
  ProgressionStatus: string = '';
  showError: boolean = false;
  showLoader: boolean = false;

  constructor(private dialogRef: MatDialogRef<AlumniStudentProgressionPopupComponent>) { }

  ngOnInit(): void {
    
  }


  onSearch() {
    // Validation: at least one field must be filled
    if (!this.value && !this.proofStatus && !this.ProgressionStatus) {
      return;
    }
    else{
      this.showLoader = true;
        const formData = {
        registrationNumber: this.value,
        proofStatus: this.proofStatus,
        progressionStatus: this.ProgressionStatus
      };
      this.dialogRef.close(formData); // Send data to parent component
    }

  }

}
