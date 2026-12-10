import { Injectable, Optional } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

import { StorageService } from './storage.service';
import { SucessDialogComponent } from '../dialog/sucess-dialog/sucess-dialog.component';
import { ErrorComponent } from '../dialog/sucess-dialog/error/error.component';
import { WarningDialogComponent } from '../dialog/sucess-dialog/warning-dialog/warning-dialog.component';

const AUTH_API = 'https://projectsapi.lpu.in/';

@Injectable({
  providedIn: 'root',
})
export class CohortcommonService {
  // Reactive state management using BehaviorSubject (pattern from MouDocumentsService)
  private selectedCohortsSubject = new BehaviorSubject<any[]>([]);
  public selectedCohorts$ = this.selectedCohortsSubject.asObservable();

  private selectedSubject = new BehaviorSubject<any[]>([]);
  public selected$ = this.selectedSubject.asObservable();

  private sectionListSubject = new BehaviorSubject<any>(null);
  public sectionList$ = this.sectionListSubject.asObservable();

  private isLoadingSubject = new BehaviorSubject<boolean>(false);
  public isLoading$ = this.isLoadingSubject.asObservable();

  // Dialog references
  errDialogRef?: MatDialogRef<ErrorComponent>;
  warningDialogRef?: MatDialogRef<WarningDialogComponent>;
  successDialogRef?: MatDialogRef<SucessDialogComponent>;

  storedData: string | null = null;
  username: any;

  // Dialog configuration
  private readonly defaultDialogConfig: MatDialogConfig = {
    width: 'auto',
    height: 'auto',
    disableClose: true,
    minWidth: '320px',
    maxWidth: '320px',
  };

  constructor(
    private _dialogBox: MatDialog,
    private router: Router,
    @Optional() private storageService?: StorageService,
    @Optional() private http?: HttpClient,
  ) {}

  // Synchronous getters/setters with reactive subject updates for backwards compatibility
  get selectedCohorts(): any[] {
    return this.selectedCohortsSubject.value;
  }

  set selectedCohorts(data: any[]) {
    this.selectedCohortsSubject.next(data || []);
  }

  get selected(): any[] {
    return this.selectedSubject.value;
  }

  set selected(data: any[]) {
    this.selectedSubject.next(data || []);
  }

  get sectionList(): any {
    return this.sectionListSubject.value;
  }

  set sectionList(section: any) {
    this.sectionListSubject.next(section);
  }

  get isLoading(): boolean {
    return this.isLoadingSubject.value;
  }

  set isLoading(loading: boolean) {
    this.isLoadingSubject.next(loading);
  }

  // Clear cache and reset state
  clearCache(): void {
    this.selectedCohortsSubject.next([]);
    this.selectedSubject.next([]);
    this.sectionListSubject.next(null);
    this.isLoadingSubject.next(false);
  }

  getSelectedSection(): any {
    return this.sectionListSubject.value;
  }

  setSelectionSection(section: any): void {
    this.sectionList = section;
  }

  getSelectedCohorts(): any[] {
    return this.selectedCohortsSubject.value;
  }

  setSelectedCohorts(data: any): void {
    this.selectedCohorts = data;
  }

  getSelected(): any[] {
    return this.selectedSubject.value;
  }

  setSelected(data: any): void {
    this.selected = data;
  }

  successPopup(message: string): MatDialogRef<SucessDialogComponent> {
    this.successDialogRef = this._dialogBox.open(
      SucessDialogComponent,
      this.defaultDialogConfig,
    );
    this.successDialogRef.componentInstance.confirmMessage = message;
    return this.successDialogRef;
  }

  errorPopup(message: string): MatDialogRef<ErrorComponent> {
    this.errDialogRef = this._dialogBox.open(
      ErrorComponent,
      this.defaultDialogConfig,
    );
    this.errDialogRef.componentInstance.confirmMessage = message;
    return this.errDialogRef;
  }

  warningPopup(message: string): MatDialogRef<WarningDialogComponent> {
    this.warningDialogRef = this._dialogBox.open(
      WarningDialogComponent,
      this.defaultDialogConfig,
    );
    this.warningDialogRef.componentInstance.confirmMessage = message;
    return this.warningDialogRef;
  }

  exportToExcel(data: any[], fileName: string): void {
    if (!data || !data.length) {
      return;
    }
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
    const workbook: XLSX.WorkBook = {
      Sheets: { data: worksheet },
      SheetNames: ['data'],
    };
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });

    const blob = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    saveAs(blob, `${fileName}.xlsx`);
  }

  getLoginName(): string {
    if (this.storageService) {
      const user = this.storageService.getUser();
      if (typeof user === 'string' && user.trim()) {
        return user;
      }
      if (user && typeof user === 'object') {
        const name =
          user.UserName ||
          user.username ||
          user.LoginName ||
          user.userId ||
          user.uid;
        if (name) {
          return String(name);
        }
      }
    }

    this.storedData = localStorage.getItem('checkData');
    if (this.storedData) {
      try {
        const checkData = JSON.parse(this.storedData);
        return checkData?.UserName || '';
      } catch (e) {
        console.error('Error parsing checkData from localStorage', e);
      }
    }

    console.log('checkData not found in localStorage');
    return '';
  }
}
