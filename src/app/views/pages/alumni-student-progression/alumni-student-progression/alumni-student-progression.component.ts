import {
  Component,
  OnInit,
  ViewChild,
  ElementRef,
  AfterViewInit,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
} from '@angular/forms';
import { Validators } from '@angular/forms';
// import { CohortnetworkService } from 'src/app/_services/old-cohortnetwork.service';
import { CohortcommonService } from 'src/app/_services/cohortcommon.service';
import { AuthService } from 'src/app/_services/auth.service';
import { StorageService } from 'src/app/_services/storage.service';
import { ActivatedRoute } from '@angular/router';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { AppApiUrls } from 'src/app/app.constant';
import {
  HttpClient,
  HttpEventType,
  HttpHeaders,
  HttpResponse,
} from '@angular/common/http';
import { MatSort } from '@angular/material/sort';
import * as XLSX from 'xlsx';
import { interval, Observable, Subject, Subscription } from 'rxjs';
import { takeWhile, finalize, takeUntil, take } from 'rxjs/operators';
import { AlumniStudentProgressionPopupComponent } from '../../alumni-student-progression-popup/alumni-student-progression-popup.component';
import { EditPopupComponent } from '../../alumni-student-progression-popup/edit-popup/edit-popup.component';
import { saveAs } from 'file-saver';
import { CohortnetworkService } from 'src/app/_services/cohortnetwork.service';

@Component({
  selector: 'app-alumni-student-progression',
  templateUrl: './alumni-student-progression.component.html',
  styleUrls: ['./alumni-student-progression.component.scss'],
})
export class AlumniStudentProgressionComponent implements OnInit {
  mainForm: FormGroup;
  selected: string = '';
  errorMessage: any;
  isLoading: number;
  isLoginFailed: boolean;
  showLoader: boolean = false;
  pasoutYears: any;
  schoolName: any;
  @ViewChild('fileUpload') fileUpload!: ElementRef<HTMLInputElement>;
  @ViewChild('zipUpload') zipUpload!: ElementRef<HTMLInputElement>;
  zipFileName: string = '';
  zipTotalExtracted: number = 0;
  zipMatchedCount: number = 0;
  zipFilesMap: Map<string, { fileName: string; regNoKey: string; blob: Blob; fullFtpPath: string }> = new Map();
  extractedFilesList: Array<{ fileName: string; regNoKey: string; blob: Blob; fullFtpPath: string }> = [];
  excelRows: any[] = [];
  ftpBaseUrl: string = AppApiUrls.FTP_STUDENT_PROGRESSION_PATH;
  fileName: string = '';
  excelData: any[] = [];
  base64String: string = '';
  base64Csv: string = '';
  schoolID: string;
  dataSource1: MatTableDataSource<any>;
  dataSource2: MatTableDataSource<any>;
  dataSource3: MatTableDataSource<any>;
  transposedData: any[] = [];
  displayedColumnsA = [
    'progressionTargetAndProofTarget1',
    'progressionAchivement',
    'progressionAchivementPercentage',
  ];
  displayedColumnsB = [
    'progressionTargetAndProofTarget',
    'proofAchivement',
    'proofAchivementPercentage',
  ];
  displayedColumnsD = [
    'ProofTargetSw',
    'proofAchivementSw',
    'proofAchivementPercentageSw',
  ];
  displayedColumnsE: string[] = [
    'regNo',
    'studentName',
    'yearOfQualifying',
    'levelOfExam',
    'nameOfCompetitiveExam',
    'linkOfRelevantDocument',
    'higherStudiesOrGovtOrg',
    'higherStudiesDocLink',
    'progression',
    'progressionStatus',
    'proof',
    'proofType',
    'universityOrCompany',
    'programOrDesignation',
    'schoolName',
    'Action',
  ];
  displayedColumnsF: string[] = ['CEtarget', 'cEAchived', 'cEpercentage'];

  studentDetailByid: any;
  DownloadCSV: any;
  totalCount: number = 0;
  pageSize: number = 15;
  pageIndex: number = 0;
  resetSearchBtn: boolean = false;
  searchInput: string;

  uploadProgress: number | null = null; // 0-100 or null when idle
  uploading = false;
  receivedData: any;
  simulatedSub?: Subscription;
  simulateFailure = false; // set true to simulate a failed upload

  private cancel$ = new Subject<void>();
  private finished$ = new Subject<void>();

  constructor(
    private http: HttpClient,
    public dialog: MatDialog,
    public fb: FormBuilder,
    private CohortnetworkService: CohortnetworkService,
    private authService: AuthService,
    private storageService: StorageService,
    public _matDialog: MatDialog,
    private route: ActivatedRoute,
    private CohortcommonService: CohortcommonService,
    //private cdr: ChangeDetectorRef
  ) {
    this.dataSource1 = new MatTableDataSource();
    this.dataSource2 = new MatTableDataSource();
    this.dataSource3 = new MatTableDataSource();
  }

  ngOnInit(): void {
    this.fromInit();
    this.disableDropdown();
    let loginName = this.route.snapshot.params['loginName'];
    if (loginName != '' && loginName != undefined) {
      this.getToken(loginName);
    } else {
      this.getPassoutYear();
    }
  }

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  //readonly dialog = inject(MatDialog);
  openDialog() {
    let form = this.mainForm.value;
    const dialogRef = this.dialog.open(AlumniStudentProgressionPopupComponent, {
      width: 'auto',
      maxWidth: '90vw',
      panelClass: 'dialog-container',
      data: { schoolID: form.schoolName, passoutYear: form.passoutYear },
    });
    dialogRef.afterClosed().subscribe((result) => {
      this.showLoader = true;
      if (result) {
        //console.log('Received data:', result);
        this.receivedData = result;
        setTimeout(() => {
          this.GetAlumniStudentSearchData();
        }, 1000);
      } else {
        this.showLoader = false;
      }
    });
  }

  resetSearch() {
    this.receivedData = undefined;
    this.GetAlumniStudentData();
  }

  GetAlumniStudentSearchData(pageIndex: number = 0, pageSize: number = 15) {
    let form = this.mainForm.value;
    this.showLoader = true;
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
    const offset = pageIndex * pageSize;
    const reqBody = {
      schoolid: form.schoolName,
      passoutYear: form.passoutYear,
      registrationNumber: this.receivedData.registrationNumber,
      proofStatus: this.receivedData.proofStatus,
      progressionStatus: this.receivedData.progressionStatus,
      offset: offset,
      limit: pageSize,
      Type: 'search',
    };
    //console.log("This is request body",reqBody);
    this.CohortnetworkService.postWithAuth(
      AppApiUrls.API_GET_ALUMNI_DATA,
      reqBody,
    ).subscribe({
      next: (data: any) => {
        this.totalCount = data.item1[0].totalCount;
        if (this.totalCount == 0) {
          this.CohortcommonService.errorPopup('No Records Found');
          this.GetAlumniStudentData();
          return;
        } else {
          this.resetSearchBtn = true;
        }
        this.dataSource3 = new MatTableDataSource(data.item2);
        console.log(JSON.stringify(this.dataSource3));
      },
      error: (error: any) => {
        console.error('An error occurred:', error);
        this.showLoader = false;
      },
      complete: () => {
        this.showLoader = false;
        /// console.log('Request completed');
      },
    });
  }

  ngAfterViewInit() {
    this.dataSource3.paginator = this.paginator;
    this.dataSource3.sort = this.sort;
  }

  onEdit(id: any) {
    this.showLoader = true;
    this.CohortnetworkService.getRoadmap(
      AppApiUrls.API_GET_ALUMNI_EDIT + id,
    ).subscribe(
      (response: any) => {
        this.studentDetailByid = response.item1;
        const dialogRef = this.dialog.open(EditPopupComponent, {
          width: '65%', // desktop width
          maxWidth: '92vw', // responsive cap
          minWidth: '300px', // avoid too small
          autoFocus: false, // optional: prevent jumping
          restoreFocus: true,
          panelClass: 'dialog-container',
          data: this.studentDetailByid,
        });
        dialogRef.afterClosed().subscribe((result) => {
          if (result) {
            if (this.receivedData != undefined) {
              this.GetAlumniStudentSearchData(this.pageIndex, this.pageSize);
            } else {
              this.GetAlumniStudentData(this.pageIndex, this.pageSize);
            }
            this.GetAllSchoolProgressionData();
            this.GetSchoolWiseProgressionData();
          }
        });
        this.showLoader = false;
      },
      (error: any) => {
        console.error('An error occurred:', error);
        this.showLoader = false;
      },
    );
  }

  onDelete(id: any) {
    this.showLoader = true;
    this.CohortnetworkService.getRoadmap(
      AppApiUrls.API_DELETE_ALUMNI_STUDENT + id,
    ).subscribe(
      (response: any) => {
        if (this.receivedData != undefined) {
          this.GetAlumniStudentSearchData(this.pageIndex, this.pageSize);
        } else {
          this.GetAlumniStudentData(this.pageIndex, this.pageSize);
        }
        this.GetAllSchoolProgressionData();
        this.GetSchoolWiseProgressionData();
        this.showLoader = false;
        //this.CohortcommonService.successPopup('Entry Deleted');
      },
      (error: any) => {
        console.error('An error occurred:', error);
        this.showLoader = false;
      },
    );
  }

  onDeleteButtonClick(itemId: string) {
    const dialogRef = this.CohortcommonService.warningPopup(
      'Are You Sure You Want to delete this entry ?',
    );
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.onDelete(itemId);
        }
      });
  }

  onDeleteSchoolButtonClick() {
    const dialogRef = this.CohortcommonService.warningPopup(
      'Are You Sure You Want to delete this entry ?',
    );
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.deleteSchool();
        }
      });
  }

  deleteSchool() {
    this.showLoader = true;
    this.CohortnetworkService.getRoadmap(
      AppApiUrls.API_DELETE_SCHOOL_DATA +
        this.schoolID +
        '/' +
        this.mainForm.value.passoutYear,
    ).subscribe(
      (response: any) => {
        this.CohortcommonService.successPopup(
          'Relevant School data deleted successfully',
        );
        this.GetSchoolWiseProgressionData();
        this.GetAllSchoolProgressionData();
        this.showLoader = false;
      },
      (error: any) => {
        console.error('An error occurred:', error);
        this.showLoader = false;
      },
    );
  }

  isFiltering = false;
  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.isFiltering = !!value;
    this.dataSource3.filter = value;
    this.dataSource3.paginator?.firstPage();
  }

  getToken(id: any) {
    this.authService.loginTemp(id).subscribe({
      next: (data) => {
        this.storageService.saveUser(data);
        this.getPassoutYear();
      },
      error: (err) => {
        console.error('Failed to get token:', err);
        this.isLoading = 0;
        this.isLoginFailed = true;
        this.showLoader = false;
      },
    });
  }

  startSimulatedUpload() {
    if (this.uploading) return;

    this.uploading = true;
    this.uploadProgress = 0;

    // reset cancel subject for this new run
    this.cancel$ = new Subject<void>();

    interval(300)
      .pipe(
        takeUntil(this.cancel$),
        takeWhile(() => (this.uploadProgress ?? 0) < 100),
        finalize(() => {
          if ((this.uploadProgress ?? 0) >= 100) {
            this.onSimulatedComplete();
          } else {
            // cancelled before completion
            this.cancelSimulation();
          }
        }),
      )
      .subscribe(() => {
        const next = Math.min(
          100,
          (this.uploadProgress ?? 0) + Math.floor(5 + Math.random() * 8),
        );
        this.uploadProgress = next;
        if (next >= 100) {
          // let takeWhile/ finalize handle completion
        }
      });
  }

  onSimulatedComplete() {
    setTimeout(() => {
      //this.uploading = true;
      //this.uploadProgress = 0;
      console.log('File upload complete');
    }, 600);
  }

  onSimulatedError() {
    this.uploading = false;
    console.error('Simulated upload failed');
  }

  cancelSimulation() {
    this.cancel$.next();
    this.simulatedSub?.unsubscribe();
    this.simulatedSub = undefined;
    this.uploading = false;
    this.uploadProgress = null;
    this.fileName = '';
    this.base64Csv = '';
    this.excelRows = [];
    this.clearZipState();

    // Reset file input so same file can be selected again
    if (this.fileUpload?.nativeElement) {
      this.fileUpload.nativeElement.value = '';
    }
  }

  clearZipState(): void {
    this.zipFileName = '';
    this.zipTotalExtracted = 0;
    this.zipMatchedCount = 0;
    this.zipFilesMap.clear();
    this.extractedFilesList = [];
    if (this.zipUpload?.nativeElement) {
      this.zipUpload.nativeElement.value = '';
    }
  }

  retry() {
    // reset flags and start again
    this.simulateFailure = true; //false;
    //this.startSimulatedUpload();
  }

  getPassoutYear() {
    this.showLoader = true;
    this.CohortnetworkService.getRoadmap(
      AppApiUrls.API_GET_STUDENT_PASSOUTYEAR,
    ).subscribe(
      (response: any) => {
        this.pasoutYears = response.item1;
        this.getSchoolName();
        this.showLoader = false;
      },
      (error: any) => {
        console.error('An error occurred:', error);
        this.showLoader = false;
      },
    );
  }

  getSchoolName() {
    this.showLoader = true;
    this.CohortnetworkService.getRoadmap(
      AppApiUrls.API_GET_SCHOOLNAME,
    ).subscribe(
      (response: any) => {
        this.schoolName = response.item1;
        this.showLoader = false;
        // console.log(this.schoolName);
      },
      (error: any) => {
        console.error('An error occurred:', error);
        this.showLoader = false;
      },
    );
  }

  setSchoolId() {
    let form = this.mainForm.value;
    this.schoolID = form.schoolName;
  }

  GetAllSchoolProgressionData() {
    this.showLoader = true;
    const reqBody = {
      passoutYear: this.mainForm.value.passoutYear,
      //schoolId: "1",
    };
    this.CohortnetworkService.postWithAuth(
      AppApiUrls.API_GET_PROGRESSION_DATA,
      reqBody,
    ).subscribe((data: any) => {
      this.dataSource2 = data.item1;
      this.showLoader = false;
    });
    (error: any) => {
      //console.error('An error occurred:', error);
      this.showLoader = false;
    };
  }

  //  // reuse this method inside component (no separate service)
  //   downloadFile(url: string) {
  //     const authToken = this.storageService.getUser();
  //     const headers = new HttpHeaders({
  //        Authorization: `Bearer ${authToken.token}`,
  //       'Access-Control-Allow-Origin': '*',
  //       'Access-Control-Allow-Headers': 'Content-Type',
  //       'mode': 'no-cors'
  //     });

  //     // return observable of full response with blob body
  //     return this.http.get(url, {
  //       headers,
  //       observe: 'response',
  //       responseType: 'blob'
  //     }) as Observable<HttpResponse<Blob>>;
  //   }

  ExportAllSchoolData() {
    this.mainForm.value.schoolName = null;
    this.ExportAll();
  }

  ExportAll() {
    this.showLoader = true;

    const body = {
      passoutYear: this.mainForm.value.passoutYear,
      schoolId: this.mainForm.value.schoolName,
    };

    this.CohortnetworkService.postWithAuthAlumni(
      //'https://projectsapi.lpu.in/api/StudentProgression/ExportToExcel',
      AppApiUrls.API_GET_ALL_SCHOOL_DATA,
      body,
    ).subscribe({
      next: (response: HttpResponse<Blob>) => {
        this.showLoader = false;

        if (response.status === 200 && response.body) {
          const blob = response.body;
          const mimeType = blob.type || 'text/csv';
          const filename =
            this.getFileNameFromHeader(response) ||
            `Data_${body.passoutYear}.csv`;
          const fileBlob = new Blob([blob], { type: mimeType });
          saveAs(fileBlob, filename);
        } else {
          alert('No file returned from server.');
        }
      },

      error: async (err) => {
        this.showLoader = false;
        console.error('Download error:', err);

        if (err.error instanceof Blob) {
          alert(await err.error.text());
        } else {
          alert('Server error: ' + (err.message || 'Something went wrong.'));
        }
      },
    });
  }

  // ExportAll() {

  //   this.showLoader = true;
  //   const apiUrl = AppApiUrls.API_GET_ALL_SCHOOL_DATA + this.mainForm.value.passoutYear +"/"+ this.mainForm.value.schoolName;

  //   this.downloadFile(apiUrl).subscribe({

  //     next: resp => {
  //       this.showLoader = false;
  //       const blob = resp.body!;
  //       // try to read filename from Content-Disposition header
  //       const cd = resp.headers.get('content-disposition') || '';
  //       let filename = `Data_${this.mainForm.value.passoutYear}.csv`;
  //       const m = /filename\*=UTF-8''(.+)$/.exec(cd) || /filename="?([^"]+)"?/.exec(cd);
  //       if (m && m[1]) filename = decodeURIComponent(m[1]);

  //       // create object URL and trigger download
  //       const url = window.URL.createObjectURL(blob);
  //       const a = document.createElement('a');
  //       a.href = url;
  //       a.download = filename;
  //       document.body.appendChild(a);
  //       a.click();
  //       a.remove();
  //       window.URL.revokeObjectURL(url);
  //     },
  //     error: err => {
  //       console.error('Download error', err);
  //       this.showLoader = false;
  //     }
  //   });
  // }

  // helper to parse filename from Content-Disposition
  getFileNameFromHeader(resp: HttpResponse<Blob>): string | null {
    const cd = resp.headers.get('content-disposition') || '';
    const m =
      /filename\*=UTF-8''(.+)$/.exec(cd) || /filename="?([^"]+)"?/.exec(cd);
    return m && m[1] ? decodeURIComponent(m[1]) : null;
  }

  GetSchoolWiseProgressionData() {
    this.GetAllSchoolProgressionData();
    this.GetAlumniStudentData();
    const reqBody = {
      passoutYear: this.mainForm.value.passoutYear,
      schoolId: this.schoolID,
    };
    this.CohortnetworkService.postWithAuth(
      AppApiUrls.API_GET_SCHOOLWISEPROGRESSION_DATA,
      reqBody,
    ).subscribe((data: any) => {
      this.dataSource1 = data.item1;
      //console.log(this.dataSource1);
    });

    (error: any) => {
      console.error('An error occurred:', error);
      this.showLoader = false;
    };
  }

  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    if (this.receivedData != undefined) {
      this.GetAlumniStudentSearchData(this.pageIndex, this.pageSize);
    } else {
      this.GetAlumniStudentData(this.pageIndex, this.pageSize);
    }
  }

  GetAlumniStudentData(pageIndex: number = 0, pageSize: number = 15) {
    this.resetSearchBtn = false;
    this.showLoader = true;
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;

    const offset = pageIndex * pageSize;
    const reqBody = {
      passoutYear: this.mainForm.value.passoutYear,
      schoolId: this.schoolID,
      offset: offset,
      limit: pageSize,
    };

    this.CohortnetworkService.postWithAuth(
      AppApiUrls.API_GET_ALUMNI_DATA,
      reqBody,
    ).subscribe({
      next: (data: any) => {
        this.totalCount = data.item1[0].totalCount;
        this.dataSource3 = new MatTableDataSource(data.item2);
        console.log(this.dataSource3);
      },
      error: (error: any) => {
        this.showLoader = false;
      },
      complete: () => {
        this.showLoader = false;
      },
    });
  }

  fromInit() {
    this.mainForm = this.fb.group({
      passoutYear: ['', Validators.required],
      schoolName: ['', Validators.required],
      dataFile: ['', [Validators.required]],
      getProgression: [{ value: '', disabled: true }],
    });
  }

  disableDropdown() {
    this.mainForm.get('passoutYear')?.valueChanges.subscribe((value) => {
      const progressionControl = this.mainForm.get('getProgression');
      if (value) {
        progressionControl?.enable();
      } else {
        progressionControl?.disable();
      }
    });
  }

  reset() {
    ///event.preventDefault();
    //this.dataSource.data.length = 0;
    this.mainForm.reset();
    this.clearZipState();
    this.excelRows = [];
    this.fileName = '';
    this.base64Csv = '';
  }

  excelFileValidator(control: AbstractControl): ValidationErrors | null {
    const file = control.value;
    if (!file) return null;

    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
    ];

    return validTypes.includes(file.type) ? null : { invalidType: true };
  }

  uploadProofFilesToFtp(): void {
    if (!this.extractedFilesList || this.extractedFilesList.length === 0) {
      return;
    }

    const formData = new FormData();
    formData.append('schoolId', this.mainForm.value.schoolName || '');
    formData.append('targetPath', AppApiUrls.FTP_STUDENT_PROGRESSION_PATH);

    for (const item of this.extractedFilesList) {
      formData.append('files', item.blob, item.fileName);
      formData.append('documentProofPaths', item.fullFtpPath);
    }

    this.CohortnetworkService.postFormDataWithAuth(
      AppApiUrls.API_UPLOAD_STUDENT_PROGRESSION_DOCUMENT,
      formData,
    ).subscribe({
      next: (res: any) => {
        console.log('Proof files uploaded to FTP server successfully:', res);
      },
      error: (err: any) => {
        console.warn('FTP Document upload call attempted:', err);
      },
    });
  }

  formSubmit() {
    this.showLoader = true;
    let form = this.mainForm.value;
    const reqBody = {
      schoolid: form.schoolName,
      filedata: this.base64Csv,
    };

    // Send extracted proof files to FTP server
    this.uploadProofFilesToFtp();

    this.CohortnetworkService.postWithAuth(
      AppApiUrls.API_SAVE_PROGRESSION_DATA,
      reqBody,
    ).subscribe((data: any) => {
      this.CohortcommonService.successPopup(
        data.item1[0].totalRecordInserted + ' entries have been recorded',
      );
      this.showLoader = false;
      this.reset();
      Object.keys(this.mainForm.controls).forEach((key) => {
        const control = this.mainForm.get(key);
        if (control) {
          control.setErrors(null);
        }
      });
      this.cancelSimulation();
    });

    (error: any) => {
      console.error('An error occurred:', error);
      this.showLoader = false;
    };
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (!file) return;
    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
    ];

    if (!validTypes.includes(file.type)) {
      this.CohortcommonService.errorPopup(
        'Only .xlsx and .xls file format allowed',
      );
      this.mainForm.get('dataFile')?.setErrors({ invalidType: true });
      this.cancelSimulation();
      return;
    } else {
      this.startSimulatedUpload();
    }

    this.fileName = file.name;
    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      const binaryStr: string = e.target.result;
      const workbook: XLSX.WorkBook = XLSX.read(binaryStr, { type: 'binary' });
      const sheetName: string = workbook.SheetNames[0];
      const worksheet: XLSX.WorkSheet = workbook.Sheets[sheetName];
      this.excelRows = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
      this.reconcileZipAndExcel();
    };
    reader.readAsBinaryString(file);
  }

  onZipFileSelected(event: any): void {
    const file: File = event.target.files?.[0];
    if (!file) return;

    const isZip =
      file.name.toLowerCase().endsWith('.zip') ||
      file.type === 'application/zip' ||
      file.type === 'application/x-zip-compressed';

    if (!isZip) {
      this.CohortcommonService.errorPopup('Only .zip files are allowed for proofs');
      if (this.zipUpload?.nativeElement) {
        this.zipUpload.nativeElement.value = '';
      }
      return;
    }

    this.zipFileName = file.name;
    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      try {
        const arrayBuffer: ArrayBuffer = e.target.result;
        const cfb = (XLSX as any).CFB.read(new Uint8Array(arrayBuffer), {
          type: 'array',
        });
        this.zipFilesMap.clear();
        this.extractedFilesList = [];

        if (cfb && cfb.FileIndex) {
          for (const entry of cfb.FileIndex) {
            // entry.type === 2 denotes a regular file entry
            if (entry.type === 2 && entry.content && entry.content.length > 0) {
              const rawName: string = entry.name || '';
              if (
                rawName.startsWith('__MACOSX') ||
                rawName.includes('.DS_Store')
              ) {
                continue;
              }
              const cleanName = rawName.replace(/^.*[\\\/]/, '').trim();
              if (!cleanName) continue;

              const dotIdx = cleanName.lastIndexOf('.');
              const regNoKey = (
                dotIdx !== -1 ? cleanName.substring(0, dotIdx) : cleanName
              )
                .trim()
                .toLowerCase();

              const fileBlob = new Blob([entry.content]);
              const fullFtpPath = `${AppApiUrls.FTP_STUDENT_PROGRESSION_PATH}${cleanName}`;
              const item = {
                fileName: cleanName,
                regNoKey: regNoKey,
                blob: fileBlob,
                fullFtpPath: fullFtpPath,
              };

              this.zipFilesMap.set(regNoKey, item);
              this.extractedFilesList.push(item);
            }
          }
        }

        this.zipTotalExtracted = this.extractedFilesList.length;
        this.reconcileZipAndExcel();

        this.CohortcommonService.successPopup(
          `Extracted ${this.zipTotalExtracted} proof file(s) from zip archive.`,
        );
      } catch (err: any) {
        console.error('Error extracting zip file:', err);
        this.CohortcommonService.errorPopup('Failed to extract files from zip archive');
      }
    };
    reader.readAsArrayBuffer(file);
  }

  reconcileZipAndExcel(): void {
    if (!this.excelRows || this.excelRows.length === 0) {
      return;
    }

    let matched = 0;
    for (const row of this.excelRows) {
      // Find regNo field in row regardless of case
      const regNoVal = String(
        row['RegNo'] ??
          row['regNo'] ??
          row['Regno'] ??
          row['REGNO'] ??
          row['RegistrationNumber'] ??
          row['registrationNumber'] ??
          '',
      ).trim();

      if (regNoVal) {
        const cleanKey = regNoVal.toLowerCase();
        if (this.zipFilesMap.has(cleanKey)) {
          const zipFile = this.zipFilesMap.get(cleanKey)!;
          row['documentProofPath'] = zipFile.fullFtpPath;
          matched++;
        } else if (row['documentProofPath'] === undefined) {
          row['documentProofPath'] = '';
        }
      } else if (row['documentProofPath'] === undefined) {
        row['documentProofPath'] = '';
      }
    }

    this.zipMatchedCount = matched;

    // Convert reconciled rows into CSV and update base64Csv
    const worksheet = XLSX.utils.json_to_sheet(this.excelRows);
    const csvString = XLSX.utils.sheet_to_csv(worksheet);
    const csvBlob = new Blob([csvString], { type: 'text/csv' });
    const csvReader = new FileReader();
    csvReader.onload = () => {
      const base64 = (csvReader.result as string).split(',')[1];
      this.base64Csv = base64;
    };
    csvReader.readAsDataURL(csvBlob);
  }

  cancelUpload() {
    // Implement cancellation logic if needed
    this.uploadProgress = null;
    this.fileName = '';
  }

  isDownloadDisabled = false;
  downloadGroupFile() {
    this.isDownloadDisabled = true;
    const Headers = [
      {
        RegNo: '',
        NameOfQualifyingStudents: '',
        YearOfQualifying: '',
        LevelOfExam: '',
        NameOfCompetitiveExam: '',
        LinkOfRelevantDocument: '',
        WhetherProgressedToHigherStudiesOrGovtOrg: '',
        IfYesLinkToRelevantDocument: '',
        Progression: '',
        ProgressionStatus: '',
        Proof: '',
        ProofType: '',
        UniversityOrCompany: '',
        ProgramOrDesignation: '',
        SchoolName: '',
        documentProofPath: '',
      },
    ];

    this.CohortcommonService.exportToExcel(Headers, 'SampleExcelFileFormat');
    setTimeout(() => {
      this.isDownloadDisabled = false;
    }, 3000);
  }
}
