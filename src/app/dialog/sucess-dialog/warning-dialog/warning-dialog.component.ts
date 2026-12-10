import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-warning-dialog',
  templateUrl: './warning-dialog.component.html',
  styleUrls: ['./warning-dialog.component.scss']
})
export class WarningDialogComponent implements OnInit {
confirmMessage: string;
  constructor(  public dialogRef: MatDialogRef<WarningDialogComponent>) { }


  ngOnInit(): void {
  }
  onCancel(): void {
    this.dialogRef.close(false); // user cancelled
  }

  onDelete(): void {
    this.dialogRef.close(true); // user confirmed delete
  }
}
