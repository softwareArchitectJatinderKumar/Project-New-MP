import {
  Component,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  ViewChild,
  AfterViewInit,
  TemplateRef,
  Input,
  ElementRef,
} from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

import Swal from 'sweetalert2';
import { MatPaginator, _MatPaginatorBase } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AuthService } from 'src/app/_services/auth.service';
import { StorageService } from 'src/app/_services/storage.service';
import * as XLSX from 'xlsx';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import swal from 'sweetalert2';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { MouDocumentsService } from 'src/app/_services/mou-documents.service';
import { ActivatedRoute } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LpujournalbookService } from 'src/app/_services/lpujournalbook.service';
import { WizardComponent as BaseWizardComponent } from 'angular-archwizard';
import { ContentChange, SelectionChange } from 'ngx-quill';
import { NgxSpinnerService } from 'ngx-spinner';
// import { PlacementService } from 'src/app/_services/placement.service';
import { DataTable } from 'simple-datatables';
import { MatTableDataSource } from '@angular/material/table';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { DeviceDetectorService } from 'ngx-device-detector';
import { DevToolsDetectionService } from '../web-api-services/DevToolsDetectionService .service';
import { PlacementService } from '../web-api-services/placement.service';
// import { DevToolsDetectionService } from 'app/_services/DevToolsDetectionService .service';

interface SchoolDivision {
  id: string;
  schoolDivision: string;
}

@Component({
  selector: 'app-meeting',
  templateUrl: './meeting.component.html',
  styleUrls: ['./meeting.component.scss'],
})
export class MeetingComponent implements OnInit, AfterViewInit {
  defaultNavActiveId = 0;
  @ViewChild('nonregremarks') nonregremarks: TemplateRef<any>;
  htmlData: any[] = [];
  temp: any[] = [];
  htmlData1: any[] = [];
  temp1: any[] = [];
  messageAuthorized: any = '';
  isMessage: any = false;
  htmlData2: any[] = [];
  temp2: any[] = [];
  @ViewChild('scrollBox') scrollBox!: ElementRef;

  @Input() codeContent: any;
  // defaultNavActiveId = undefined;
  copy: string = 'copy';

  dataSourceHtmlData: MatTableDataSource<any>;
  dataSourceHtmlData2: MatTableDataSource<any>;
  dataSourceHtmlData3: MatTableDataSource<any>;
  @ViewChild('metricSource') metricSource: TemplateRef<any>;
  @ViewChild('paginator1') paginator: MatPaginator;
  @ViewChild('paginator2') paginator2: MatPaginator;
  @ViewChild(MatPaginator) paginator3: MatPaginator;
  loadingIndicator = false;
  ColumnMode = ColumnMode;
  selectedAttributes: any = '';
  selectedReports: any = '';
  selectedReportsName: any = '';
  isVisible: any = false;
  validationForm1: UntypedFormGroup;
  validationForm2: UntypedFormGroup;
  isExportToExcel1: any = false;
  isExportToExcel2: any = false;
  isExportToExcel3: any = false;
  isForm1Submitted: Boolean;
  isForm2Submitted: Boolean;
  ddlMonths: any[] = [];
  meetingCountData: any[] = [];
  meetingCountDataSummary: any[] = [];
  ddlCombined: any[] = [];
  ddlAllCombined: any[] = [];
  header1: any[] = [];
  metricSourceData: any[] = [];
  uniquemetricSourceData: any[] = [];
  header2: any[] = [];
  header3: any[] = [];
  @ViewChild('wizardForm') wizardForm: BaseWizardComponent;
  @ViewChild(MatSort) sort: MatSort;
  htmlText = `<p> Journal Introduction </p>`;
  quillConfig = {
    toolbar: {
      container: [
        ['bold', 'italic', 'underline', 'strike'], // toggled buttons
        ['code-block'],
        //  [{ 'header': 1 }, { 'header': 2 }],               // custom button values
        [{ list: 'ordered' }, { list: 'bullet' }],
        [{ script: 'sub' }, { script: 'super' }], // superscript/subscript
        [{ indent: '-1' }, { indent: '+1' }], // outdent/indent
        //  [{ 'direction': 'rtl' }],                         // text direction

        //  [{ 'size': ['small', false, 'large', 'huge'] }],  // custom dropdown
        [{ header: [1, 2, 3, 4, 5, 6, false] }],

        [{ align: [] }],

        //  ['clean'],                                         // remove formatting button

        //  ['link'],
        ['link', 'image', 'video'],
      ],
    },
  };
  fileUrls: any[] = [];
  keyData: any[] = [];
  EditorData: any[] = [];
  editorForm: FormGroup;
  filteredEventRegisterationData: any[] = [];
  PropertiesData: any[] = [];
  chunkedProperties: any[][] = [];
  dataSource: any;
  showNoDataFoundMessage: boolean;
  filterText: any;
  isLoginFailed: boolean = false;
  journalForm!: FormGroup;
  dynamicForm: FormGroup;
  JournalTitle: string;
  SubTitle: string;
  Introduction: string;
  Volume: string;
  PublishDate: string;
  ScopeOfJournal: string;
  ThrustArea: string;
  ArticleType: string;
  responses: any;
  fileData: File;
  fileStatus: boolean;
  FileData: File;
  fileName: string;
  uploadEnabled: boolean = false;
  properties: any[] = [];
  responsesData: any[] = [];
  fileNames: string;
  ISSNNo: string;
  RegNo: string;
  Periodicity: string;
  Language: string;
  Scope: string;
  ArticleProcessCharges: string;
  OpenAccess: string;
  Print: string;
  Online: string;
  ReviewProcess: string;
  private checkInterval: any;
  placementCruxItem1: any[] = [];
  dataAll: any[] = [];
  placementCruxItem2: any[] = [];
  placementCruxItem3: any[] = [];
  placementHtmlData: any = '';
  uids: any;
  uidQueryString: number = 0;
  private dataTable1: DataTable | null = null;
  private dataTable2: DataTable | null = null;
  constructor(
    private modalService: NgbModal,
    private http: HttpClient,
    public deviceService: DeviceDetectorService,
    private placementService: PlacementService,
    private spinner: NgxSpinnerService,
    private devToolsDetectionService: DevToolsDetectionService,
    private storageService: StorageService,
    private authService: AuthService,
    public formBuilder: UntypedFormBuilder,
    private route: ActivatedRoute,
    private fb: FormBuilder,
  ) {}
  ngOnInit(): void {
    // this.ddlMonths.push({id:7,Name:'July'});
    // this.ddlMonths.push({id:8,Name:'Augest'});
    // this.ddlMonths.push({id:9,Name:'September'});
    // this.ddlMonths.push({id:10,Name:'October'});
    // this.ddlMonths.push({id:11,Name:'November'});
    // this.ddlMonths.push({id:12,Name:'December'});
    // this.ddlMonths.push({id:1,Name:'January'});
    // this.ddlMonths.push({id:2,Name:'Febuary'});
    // this.ddlMonths.push({id:3,Name:'March'});
    // this.ddlMonths.push({id:4,Name:'April'});
    // this.ddlMonths.push({id:5,Name:'May'});
    // this.ddlMonths.push({id:6,Name:'June'});
    this.isForm1Submitted = false;
    this.isForm2Submitted = false;
    // this.selectedAttributes = 12;
    (<HTMLInputElement>document.getElementById('stMain')).innerHTML =
      '<span class="themeClr">Meeting  </span> Action Reports';
    (<HTMLInputElement>document.getElementById('imgLogo')).style.width =
      '164px';
    let loginName = this.route.snapshot.params['loginName'];
    let uid = this.route.snapshot.params['uid'];
    if (loginName != '' && loginName != undefined) {
      this.spinner.show();
      if (uid != '' && uid != undefined) {
        this.uidQueryString = uid;
      }
      this.getToken(loginName);
    }
    //   this.startMonitoring();
    //   setInterval(() => {
    //   this.devToolsDetectionService.detectDevTools();
    // }, 1000); // Check every 1 second
    // if(this.deviceService.isMobile()){
  }

  openModal(uid: any) {
    let splitValue = uid.split(':');
    this.uids = uid;
    this.spinner.show();
    this.placementService
      .getMeetingSummary(splitValue[0])
      .subscribe((response) => {
        this.isVisible = true;
        this.meetingCountDataSummary = response;

        this.header2 = Object.keys(this.meetingCountDataSummary[0][0]);
        this.htmlData2 = this.meetingCountDataSummary[0];

        this.dataSourceHtmlData2 = new MatTableDataSource(this.htmlData2);

        //  this.dataSourceHtmlData.paginator= this.paginator;

        // this.modalService.open(this.nonregremarks, { size: 'sm' }).result.then((result) => {
        //   this.spinner.hide();

        //   console.log("Modal closed" + result);
        // }).catch((res) => { });
        //this.dataSourceHtmlData.sort = this.sort;

        window.scrollTo({ top: 2500, behavior: 'smooth' });
        setTimeout(() => {
          this.dataSourceHtmlData2.paginator = this.paginator2;
        }, 2000);

        this.spinner.hide();
        //  this.getCombinedReportsData();
      });
  }

  openModal1(uid: any, type: any) {
    let splitValue = uid.split(':');
    this.uids = uid;
    this.spinner.show();
    this.placementService
      .getMeetingSummary(splitValue[0])
      .subscribe((response) => {
        this.isVisible = true;
        this.meetingCountDataSummary = response;

        this.header2 = Object.keys(this.meetingCountDataSummary[0][0]);
        if (type === 'C') {
          this.htmlData2 = this.meetingCountDataSummary[0].filter(
            (x: any) => x['Record'] === 'Changed Completed To Pending',
          );
        } else if (type === 'R') {
          this.htmlData2 = this.meetingCountDataSummary[0].filter(
            (x: any) => x['Record'] === 'Reminder For Pending',
          );
        } else if (type === 'S') {
          this.htmlData2 = this.meetingCountDataSummary[0].filter(
            (x: any) => x['Record'] === 'satisfactory',
          );
        }

        this.dataSourceHtmlData2 = new MatTableDataSource(this.htmlData2);

        //  this.dataSourceHtmlData.paginator= this.paginator;

        // this.modalService.open(this.nonregremarks, { size: 'sm' }).result.then((result) => {
        //   this.spinner.hide();

        //   console.log("Modal closed" + result);
        // }).catch((res) => { });
        //this.dataSourceHtmlData.sort = this.sort;

        window.scrollTo({ top: 2500, behavior: 'smooth' });
        setTimeout(() => {
          this.dataSourceHtmlData2.paginator = this.paginator2;
        }, 2000);

        this.spinner.hide();
        //  this.getCombinedReportsData();
      });
  }

  public startMonitoring(): void {
    // Avoid multiple intervals
    if (this.checkInterval) return;

    this.checkInterval = setInterval(() => {
      this.devToolsDetectionService.detectDevTools();
    }, 1000); // Check every 1 second
  }

  public stopMonitoring(): void {
    clearInterval(this.checkInterval);
  }

  copied(e: any) {
    if (e.isSuccess) {
      this.copy = 'copied';
      setTimeout(() => {
        this.copy = 'copy';
      }, 500);
    }
  }

  ExportTOExcelData1() {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.htmlData);

    /* generate workbook and add the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    /* save to file */
    XLSX.writeFile(wb, 'Data.xlsx');
  }

  ngAfterViewInit() {
    // this.dataSourceHtmlData.paginator= this.paginator;
    // this.dataSourceHtmlData2.paginator= this.paginator2;
    // this.dataSourceHtmlData3.paginator= this.paginator3;
    // this.dataSourceHtmlData.sort = this.sort;
    //this.dataSource.paginator = this.paginator;
  }

  ExportTOExcelData2() {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.htmlData2);

    /* generate workbook and add the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    /* save to file */
    XLSX.writeFile(wb, 'Data.xlsx');
  }

  ExportTOExcelRMSData() {
    // const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(this.TABLE.nativeElement);
    // const wb: XLSX.WorkBook = XLSX.utils.book_new();
    // XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    // XLSX.writeFile(wb, 'Data.xlsx');

    let element = document.getElementById('dataTableExample111');
    const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);

    /* generate workbook and add the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

    /* save to file */
    XLSX.writeFile(wb, 'Median.xlsx');
  }
  getToken(id: any) {
    this.authService.loginTemp(id).subscribe({
      next: (data) => {
        this.storageService.saveUser(data);
        //this.getCruxReport();
        this.getMeetingDataCount();
      },
      error: (_err) => {},
    });
  }

  getMeetingDataCount() {
    this.placementService.getMeetingCounts().subscribe((response) => {
      this.meetingCountData = response;

      this.header1 = Object.keys(this.meetingCountData[0][0]);
      // wherever header1 is populated
      this.header1 = this.header1.filter(
        (col) => col !== 'Reminder For Pending',
      );
      this.htmlData = this.meetingCountData[0];

      if (this.uidQueryString > 0) {
        this.htmlData = this.htmlData.filter(
          (item) => item.UID && item.UID.includes(this.uidQueryString),
        );
      }

      this.dataSourceHtmlData = new MatTableDataSource(this.htmlData);

      setTimeout(() => {
        this.dataSourceHtmlData.paginator = this.paginator;
        //this.dataSourceHtmlData.sort = this.sort;
      }, 1000);

      this.spinner.hide();
      //  this.getCombinedReportsData();
    });
  }

  getCombinedReportsData(event: any) {
    this.spinner.show();
    this.placementService
      .getPlacementCombinedReports()
      .subscribe((response) => {
        this.ddlCombined = response.item1;
        this.ddlAllCombined = response.item1;
        if (this.ddlCombined.length == 0) {
          this.messageAuthorized =
            'You are not authorized to access this resource !';
          this.isMessage = true;
        } else {
          this.messageAuthorized = '';
          this.isMessage = false;
        }

        this.selectedAttributes = event.id;
        if (event.session.includes('Calendar')) {
          this.ddlCombined = this.ddlAllCombined.filter(
            (x) => x.sessionType === 'Calendar',
          );
        } else if (event.session.includes('Academic')) {
          this.ddlCombined = this.ddlAllCombined.filter(
            (x) => x.sessionType === 'Academic',
          );
        }

        this.spinner.hide();
      });
  }
  onChangedReports(event: any) {
    this.selectedReports = event.id;
    this.selectedReportsName = event.title;
    this.searchData();
  }

  getdata(data: any[]) {
    if (data != undefined) {
      if (data.length > 0) {
        return Object.keys(data[0]);
      } else {
        return [];
      }
    } else {
      return [];
    }
  }
  updateFilter2(event: any) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSourceHtmlData2.filter = filterValue.trim().toLowerCase(); // Trim and convert to lowercase
  }
  updateFilter(event: any) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSourceHtmlData.filter = filterValue.trim().toLowerCase(); // Trim and convert to lowercase

    // const input = event.target.value.toLowerCase();

    // // filter our data
    // if (input.length > 0) {
    //   const filtered = this.temp
    //     .filter(el =>
    //       Object.values(el).find(
    //         (val:any) =>
    //           val?.toString()
    //             .toLowerCase()
    //             .indexOf(input) !== -1
    //       ) != undefined
    //     );
    //   this.htmlData = [...filtered]
    // } else {
    //   this.htmlData = [...this.temp]
    // }

    // whenever the filter changes, always go back to the first page
  }

  // updateFilter2(event:any) {
  //   const input = event.target.value.toLowerCase();

  //   // filter our data
  //   if (input.length > 0) {
  //     const filtered = this.temp1
  //       .filter(el =>
  //         Object.values(el).find(
  //           (val:any) =>
  //             val.toString()
  //               .toLowerCase()
  //               .indexOf(input) !== -1
  //         ) != undefined
  //       );
  //     this.htmlData1 = [...filtered]
  //   } else {
  //     this.htmlData1 = [...this.temp1]
  //   }

  //     // whenever the filter changes, always go back to the first page
  //   }
  getMetricSourceDataAll(data: any) {
    return this.metricSourceData.filter(
      (x) => x['shortName'] === data.shortName,
    );
  }
  getMetricSourceData(reportId: any) {
    this.placementService.getMetricSource(reportId).subscribe({
      next: (data) => {
        this.metricSourceData = data;
        this.uniquemetricSourceData = this.metricSourceData.filter(
          (x) => x.isLogoShow != '0',
        );
      },
    });
  }

  downloadtemplate(data: any) {
    if (data == undefined || data == '' || data == 'null') {
      swal.fire({ title: 'Reports', text: 'No Record Found', icon: 'error' });
    } else {
      window.location.href =
        'https://ums.lpu.in/LpuUms/DownloadFtp.aspx?Filename=' +
        data.pointTemplate +
        ',' +
        'webftp/Planning/AccreditationBodyManuals/';
    }
  }

  viewMetricSource() {
    this.modalService
      .open(this.metricSource, { size: 'lg' })
      .result.then((result) => {
        this.spinner.hide();
        console.log('Modal closed' + result);
      })
      .catch((res) => {
        this.spinner.hide();
      });
  }

  downloadFilesWithDelay() {
    const denominations = {
      SessionId: this.selectedAttributes,
      ReportId: this.selectedReports,
    };
    // this.placementService.RunData(denominations).subscribe({
    //   next: data => {
    //
    //   },
    // });
    // const AUTH_API = 'https://projectsapi.lpu.in/';
    //  let token = this.storageService.getUser();
    //     let headers = new HttpHeaders()
    //     .set('Authorization', 'Bearer ' + token)
    //     .set('Content-Type', 'application/json');
    // this.http.post(
    //   AUTH_API + 'api/Placement/BulkData',
    //   denominations,
    //   {
    //     headers,
    //     responseType: 'blob' as 'json'
    //   }
    // ).subscribe({
    //   next: (blob: any) => {
    //     const file = new Blob([blob], { type: 'application/zip' });

    //     const url = window.URL.createObjectURL(file);
    //     const a = document.createElement('a');
    //     a.href = url;
    //     a.download = 'all-files.zip'; // 👈 Optional: filename
    //     document.body.appendChild(a);
    //     a.click();
    //     document.body.removeChild(a);
    //     window.URL.revokeObjectURL(url);
    //   },
    //   error: err => {
    //     console.error('Download failed', err);
    //     alert('Download failed.');
    //   }
    // });
    for (let i = 0; i < this.fileUrls.length; i++) {
      this.placementService.downloadFiles(this.fileUrls[i], null).subscribe({
        next: (blob: Blob) => {
          const fileURL = window.URL.createObjectURL(blob); // Create an object URL from the Blob
          const a = document.createElement('a'); // Create a link element
          a.href = fileURL;
          a.download = 'all-files.zip'; // Optional: Name the file being downloaded
          a.click(); // Simulate a click to trigger the download
          window.URL.revokeObjectURL(fileURL); // Clean up the object URL
        },
        error: (err) => {
          console.error('Download failed:', err);
          alert('Download failed.');
        },
      });
    }
    // this.fileUrls.forEach((url) => {
    //   const a = document.createElement('a');
    //   a.href = url;
    //   a.target = '_self'; // Prevent opening in new tab, directly download
    //   a.download = ''; // Let the browser name the file based on URL or content disposition
    //   document.body.appendChild(a);
    //   a.click();
    //   document.body.removeChild(a);
    // });

    // this.fileUrls.forEach((url, index) => {
    //   setTimeout(() => {
    //     this.http.get(url, { responseType: 'blob' }).subscribe(blob => {
    //       const a = document.createElement('a');
    //       const objectUrl = URL.createObjectURL(blob);
    //       a.href = objectUrl;
    //       a.download = this.getFileNameFromUrl(url);
    //       a.click();
    //       URL.revokeObjectURL(objectUrl);
    //     });
    //   }, index * 1000); // delay of 1 second per file
    // });
  }

  private getFileNameFromUrl(url: string): string {
    return url.split('/').pop() || `file-${Date.now()}`;
  }
  searchData() {
    this.htmlData = [];
    this.htmlData1 = [];
    this.htmlData2 = [];
    this.temp = [];
    this.temp1 = [];
    this.temp2 = [];
    this.header1 = [];
    this.header2 = [];
    this.header3 = [];

    // (<HTMLInputElement>document.getElementById('tr1O')).innerHTML = '';
    // (<HTMLInputElement>document.getElementById('tr2O')).innerHTML = '';
    // (<HTMLInputElement>document.getElementById('tr3O')).innerHTML = '';
    // (<HTMLInputElement>document.getElementById('tr4O')).innerHTML = '';
    this.spinner.show();
    if (this.selectedAttributes == '') {
      swal.fire({ title: 'Reports', text: 'Select Session', icon: 'error' });
      this.spinner.hide();
      return;
    } else if (this.selectedReports == '') {
      swal.fire({ title: 'Reports', text: 'Select Report', icon: 'error' });
      this.spinner.hide();
      return;
    } else {
      // const denominations =
      // {DriveID:this.selectedDriveId,Vid:this.selectedStudentReg,RemarksReason:this.form1.Reason.value,Remarks:this.form1.Remarks.value,RemarksType:'Calling Pre Drive',Type:'TPC'};

      this.loadingIndicator = true;
      const denominations = {
        SessionId: this.selectedAttributes,
        ReportId: this.selectedReports,
      };
      this.getMetricSourceData(this.selectedReports);
      this.placementService.RunOBPCombinedQuery(denominations).subscribe({
        next: (data) => {
          this.dataAll = [];

          // if (this.rmsData?.length > 0) {
          //   this.rmsDataColumns = Object.keys(this.rmsData[0]);
          // }
          if (data.length == 1) {
            this.header1 = Object.keys(data[0][0]);
            this.htmlData = data[0];
            // wherever header1 is populated
            this.header1 = this.header1.filter(
              (col) => col !== 'Reminder For Pending',
            );

            this.dataSourceHtmlData = new MatTableDataSource(this.htmlData);

            setTimeout(() => {
              this.dataSourceHtmlData.paginator = this.paginator;
              //this.dataSourceHtmlData.sort = this.sort;
            }, 1000);

            // this.temp = data[0];
            this.isExportToExcel1 = true;
            // this.isExportToExcel2 = false;
            // this.isExportToExcel3 = false;
          } else if (data.length == 2) {
            this.header1 = Object.keys(data[0][0]);
            // wherever header1 is populated
            this.header1 = this.header1.filter(
              (col) => col !== 'Reminder For Pending',
            );
            this.htmlData = data[0];
            this.dataSourceHtmlData = new MatTableDataSource(this.htmlData);

            // this.temp = data[0];
            this.header2 = Object.keys(data[1][0]);

            this.htmlData1 = data[1];

            let matchedUrls = this.htmlData1
              .map((obj) => {
                return Object.values(obj).find((value) => {
                  if (typeof value !== 'string') return false;
                  try {
                    const url = new URL(value);
                    return url.hostname === 'files.lpu.in';
                  } catch {
                    return false;
                  }
                });
              })
              .filter((url) => !!url)
              .slice(0, 10);
            this.fileUrls = matchedUrls;

            // let cc =    this.htmlData1.filter(o =>
            //   Object.keys(o).some(k => o[k].toLowerCase().includes('files.lpu.in')));

            this.dataSourceHtmlData2 = new MatTableDataSource(this.htmlData1);
            setTimeout(() => {
              //  this.dataSourceHtmlData2.paginator= this.paginator2;
              //this.dataSourceHtmlData.sort = this.sort;
            }, 2000);

            setTimeout(() => {
              this.dataSourceHtmlData.paginator = this.paginator;
              this.dataSourceHtmlData2.paginator = this.paginator2;
              //this.dataSourceHtmlData.sort = this.sort;
            }, 1000);
            // this.temp1 = data[1];
            this.isExportToExcel1 = true;
            this.isExportToExcel2 = true;
            this.isExportToExcel3 = false;
          } else if (data.length == 3) {
            this.header1 = Object.keys(data[0][0]);
            // wherever header1 is populated
            this.header1 = this.header1.filter(
              (col) => col !== 'Reminder For Pending',
            );
            this.htmlData = data[0];
            this.dataSourceHtmlData = new MatTableDataSource(this.htmlData);
            setTimeout(() => {
              this.dataSourceHtmlData.paginator = this.paginator;
              //this.dataSourceHtmlData.sort = this.sort;
            }, 1000);

            this.header2 = Object.keys(data[1][0]);
            this.htmlData1 = data[1];
            this.dataSourceHtmlData2 = new MatTableDataSource(this.htmlData1);
            setTimeout(() => {
              this.dataSourceHtmlData2.paginator = this.paginator2;
              //this.dataSourceHtmlData.sort = this.sort;
            }, 1000);

            this.header3 = Object.keys(data[2][0]);
            this.htmlData2 = data[2];
            this.dataSourceHtmlData3 = new MatTableDataSource(this.htmlData2);
            setTimeout(() => {
              this.dataSourceHtmlData3.paginator = this.paginator3;
              //this.dataSourceHtmlData.sort = this.sort;
            }, 1000);

            // this.temp2 = data[2];
            this.isExportToExcel1 = true;
            this.isExportToExcel2 = true;
            this.isExportToExcel3 = true;
          }
          //      this.dataAll = data;

          this.loadingIndicator = false;
          this.spinner.hide();
          // this.refreshDataTables();
        },
      });
      //   this.placementService.RunOBPCombinedQuery(params).subscribe((response) => {

      //

      // });
    }
  }

  onChangeMonth(event: any) {
    this.getCombinedReportsData(event);
    //this.spinner.show();

    // this.placementService.getPlacementMedianSalaryReport(this.selectedAttributes).subscribe((response) => {
    //
    //   this.placementCruxItem1  = response.item2;
    //   this.placementCruxItem2 = response.item1;
    //   setTimeout(() => {
    //     const dataTable = new DataTable("#dataTableExampleO");
    //     const dataTable1 = new DataTable("#dataTableExample");
    //     this.spinner.hide();
    //     this.isExportToExcel = true;
    // }, 1000);
    //   // const dataTable = new DataTable("#dataTableExample");

    //    // console.log(" Properties " + JSON.stringify(this.PropertiesData))
    //  });
  }
}
