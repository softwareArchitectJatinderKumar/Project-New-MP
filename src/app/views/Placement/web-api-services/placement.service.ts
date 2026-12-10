import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StorageService } from './storage.service';



const AUTH_API = 'https://projectsapi.lpu.in/';
const AUTH_API_LOCAL = 'https://projectsapi.lpu.in/'; //'https://localhost:44362/';
// const AUTH_API = 'https://localhost:7125/';

// const httpOptions = {
//   headers: new HttpHeaders({ 'Content-Type': 'application/json' })
// };

@Injectable({
  providedIn: 'root',
})
export class PlacementService {
  constructor(
    private http: HttpClient,
    private storageService: StorageService,
  ) {}

  getBatchyears(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Placement/Get', { headers });
  }

  getCurrentBatchyears(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Placement/PlacementBatchYears', {
      headers,
    });
  }

  getPlacementMentorCurrentBatchyears(): Observable<any> {
    const token = this.storageService.getUser();
    const headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Placement/PlacementMentorBatchYears', {
      headers,
    });
  }

  getRemarksReasons(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Placement/PlacementCallingRemarks', {
      headers,
    });
  }

  getPlacementDriveByBatchYear(batchYear: any, type: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementDriveByBatchYear?BatchYear=' +
        batchYear +
        '&type=' +
        type,
      { headers },
    );
  }

  getPlacementDriveByBatchYearUrl(driveId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/GetPlacementDriveCodeUrl?driveId=' + driveId,
      { headers },
    );
  }

  getDriveStudentListByBatchYear(
    batchYear: any,
    type: any,
    driveId: any,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementDriveStudentListByBatchYear?BatchYear=' +
        batchYear +
        '&type=' +
        type +
        '&driveId=' +
        driveId,
      { headers },
    );
  }

  getDriveStudentListEligibleRegByBatchYear(
    batchYear: any,
    type: any,
    driveId: any,
    typeData: any,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementDriveStudentListEligibleByBatchYear?BatchYear=' +
        batchYear +
        '&type=' +
        type +
        '&driveId=' +
        driveId +
        '&typeData=' +
        typeData,
      { headers },
    );
  }

  getDriveStudentListByBatchYearSelectedNonandAbsent(
    batchYear: any,
    type: any,
    driveId: any,
    valtype: any,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementDriveStudentListNonAndAbsentByBatchYear?BatchYear=' +
        batchYear +
        '&type=' +
        type +
        '&driveId=' +
        driveId +
        '&valType=' +
        valtype,
      { headers },
    );
  }

  getCompanyFeedback(driveId: any, type: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetCompanyFeedBack?driveId=' +
        driveId +
        '&feedbackType=' +
        type,
      { headers },
    );
  }

  getPlacementDriveMobile(val: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/GetDriveWisePhoneNumber?val=' + val,
      { headers },
    );
  }

  getDuringDriveStudentList(val: any, type: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetDuringDriveStudentList?id=' +
        val +
        '&type=' +
        type,
      { headers },
    );
  }

  getPlannerSession(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Planning/GetPlanningSession', {
      headers,
    });
  }

  getAuthBatchyears(type: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/GetAuthenticationBatchYear?type=' + type,
      { headers },
    );
  }

  getCompanyByBatchyears(batchYear: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/GetCompanyBatchWise?batchYear=' + batchYear,
      { headers },
    );
  }

  getReportType(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Planning/GetQueryType', { headers });
  }

  getCompanyByAuthBatchyears(batchYear: any, type: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetCompanyAuthenticationBatchWise?batchYear=' +
        batchYear +
        '&type=' +
        type,
      { headers },
    );
  }

  getStreamByBatchyears(batchYear: any, companyId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetStreamByBatchYear?batchYear=' +
        batchYear +
        '&companyId=' +
        companyId,
      { headers },
    );
  }

  getStreamByAuthBatchyears(
    batchYear: any,
    companyId: any,
    type: any,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetStreamByAuthBatchYear?batchYear=' +
        batchYear +
        '&companyId=' +
        companyId +
        '&type=' +
        type,
      { headers },
    );
  }

  getDriveByStreamBatchyears(
    batchYear: any,
    companyId: any,
    stream: any,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetSoftSkillPlacementDrive?batchYear=' +
        batchYear +
        '&companyId=' +
        companyId +
        '&stream=' +
        stream,
      { headers },
    );
  }

  getAuthDriveByStreamBatchyears(
    batchYear: any,
    companyId: any,
    stream: any,
    type: any,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetAuthSoftSkillPlacementDrive?batchYear=' +
        batchYear +
        '&companyId=' +
        companyId +
        '&stream=' +
        stream +
        '&type=' +
        type,
      { headers },
    );
  }

  getRounds(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Placement/GetRoundData', { headers });
  }

  getDriveAttendanceDetails(driveId: any, roundId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetPlacementStudentsDriveAttendanceDetails?driveId=' +
        driveId +
        '&roundId=' +
        roundId,
      { headers },
    );
  }

  getmouData(sessionId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/GetMouDashboardData?sessionId=' + sessionId,
      { headers },
    );
  }

  addSoftSkillData(dataSoft: any[]): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/AddPlacementSoftSkillData',
      dataSoft,
      { headers },
    );
  }

  getPlannerReportData(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(AUTH_API + 'api/Planning/RunQuery', dataSoft, {
      headers,
    });
  }

  getLinkedQueryData(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(AUTH_API + 'api/Planning/RunLinkedQuery', dataSoft, {
      headers,
    });
  }

  updateFinalSubmitSoftSkillData(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/UpdatePlacementDataForFinalSubmit',
      dataSoft,
      { headers },
    );
  }

  getSoftSkillData(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/GetPlacementSoftSkillRequestDetailShow',
      dataSoft,
      { headers },
    );
  }

  addFeedback(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(AUTH_API + 'api/Planning/AddFeedbackForm', dataSoft, {
      headers,
    });
  }

  addPrePostDuringDriveRemarks(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/SavePrePostDuringDriveRemarks',
      dataSoft,
      { headers },
    );
  }
  addStudentBulkRemarks(dataSoft: FormData): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Accept', '*/*');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/UploadBulkRemarksExcel',
      dataSoft,
      { headers },
    );
  }

  addPrePostDuringDriveResponsible(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/SavePrePostDuringDriveCompanyDiscussionStaff',
      dataSoft,
      { headers },
    );
  }

  RunOBPCombinedQuery(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/RunOBPCombinedQuery',
      dataSoft,
      { headers },
    );
  }
  downloadFiles(url: any, dataSoft: any): Observable<Blob> {
    return this.http.get(url, {
      responseType: 'blob', // Expect the response to be a Blob
    });
  }
  RunData(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(AUTH_API + 'api/Placement/BulkData', dataSoft, {
      headers,
      responseType: 'blob' as 'json',
    });
  }

  getPrePostDuringDriveRemarks(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/GetPrePostDuringDriveRemarks',
      dataSoft,
      { headers },
    );
  }

  getPrePostDuringDriveDiscussionStaff(driveId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetCompanyDiscussionStaffByLoginId?driveId=' +
        driveId,
      { headers },
    );
  }

  getPrePostDuringDriveDiscussionStaffHOS(driveId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetCompanyDiscussionStaffByLoginIdHOS?driveId=' +
        driveId,
      { headers },
    );
  }

  getDisplayAllemployee(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Planning/GetDisplayAllemployee', {
      headers,
    });
  }

  addPrePostDuringInteractionSession(dataSoft: FormData): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Accept', '*/*');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/AddPrePostDuringSession',
      dataSoft,
      { headers },
    );
  }

  getTrainingSessionData(driveId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementTrainingSessions?driveId=' + driveId,
      { headers },
    );
  }

  getTrainingSessionDatabyhos(driveId: any, poolType: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementTrainingSessionsByHOS?driveId=' +
        driveId +
        '&pooltype=' +
        poolType,
      { headers },
    );
  }

  getPlacementCruxReport(sessionId: any, month: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementCruxReport?sessionId=' +
        sessionId +
        '&month=' +
        month,
      { headers },
    );
  }

  getPlacementAlliedData(
    sessionId: any,
    shortName: any,
    month: any,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementCoreAlliedData?sessionId=' +
        sessionId +
        '&shortName=' +
        shortName +
        '&month=' +
        month,
      { headers },
    );
  }

  getPlacementDataCruxWise(sessionId: any, month: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementCruxSchoolWise?sessionId=' +
        sessionId +
        '&month=' +
        month,
      { headers },
    );
  }

  getPlacementDataCruxWiseInternship(
    sessionId: any,
    month: any,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementCruxInternshipSchoolWise?sessionId=' +
        sessionId +
        '&month=' +
        month,
      { headers },
    );
  }

  getResearchCruxReport(sessionId: any, month: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/ResearchCruxReport?sessionId=' +
        sessionId +
        '&month=' +
        month,
      { headers },
    );
  }

  getResearchCruxReportDetails(sessionId: any, month: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/ResearchCruxReportDetails?sessionId=' +
        sessionId +
        '&month=' +
        month,
      { headers },
    );
  }

  getAcademicSession(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Planning/GetPlanningAcademicSession', {
      headers,
    });
  }

  getMeetingCounts(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Planning/MeetingActionReport', {
      headers,
    });
  }

  getMeetingSummary(uid: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Planning/MeetingActionReportSummary?uid=' + uid,
      { headers },
    );
  }

  getPlacementCombinedReports(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementCombinedReportsTypes',
      { headers },
    );
  }

  getMetricSource(metricId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Planning/GetMetricSourceData?metricId=' + metricId,
      { headers },
    );
  }

  getPlacementMedianSalaryReport(sessionId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementMedianSalary?sessionId=' + sessionId,
      { headers },
    );
  }

  postSessionRemarks(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/UpdatePrePostDriveSession',
      dataSoft,
      { headers },
    );
  }

  getMetricdownload(session: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Planning/DownloadAndZip?sessoinId=' + session,
      null,
      { headers },
    );
  }

  GetPlacementCVVetting(
    BatchYear: string,
    Type: String,
    schoolId: string,
    StatusType: string,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/GetPlacementCVVetting?BatchYear=' +
        BatchYear +
        '&Type=' +
        Type +
        '&schoolId=' +
        schoolId +
        '&StatusType=' +
        StatusType,
      { headers },
    );
  }

  GetPlacementStudentContactDetails(dataSoft: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.post(
      AUTH_API + 'api/Placement/GetPlacementStudentContactDetails',
      dataSoft,
      { headers },
    );
  }

  UpdatePlacementDriveISJD(driveId: number, isJD: boolean): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.post(
      AUTH_API +
        'api/Placement/UpdatePlacementDriveISJD?driveId=' +
        driveId +
        '&isJD=' +
        isJD,
      { headers },
    );
  }

  GetPlacementMentorCandidates(uid: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementMentorCandidates?uid=' + uid,
      { headers },
    );
  }

  PlacementMentorFinalDetails(uid: any, BatchYear: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementMentorFinalDetails?uid=' +
        uid +
        '&BatchYear=' +
        BatchYear,
      { headers },
    );
  }

  PlacementMentorFinalDetailsDuplicate(
    uid: any,
    BatchYear: any,
  ): Observable<any> {
    let token = this.storageService.getUserduplicate('duplicateUser');
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementMentorFinalDetails?uid=' +
        uid +
        '&BatchYear=' +
        BatchYear,
      { headers },
    );
  }

  GetPlacementMentorCandidatesDuplicate(uid: any): Observable<any> {
    let token = this.storageService.getUserduplicate('duplicateUser');
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementMentorCandidates?uid=' + uid,
      { headers },
    );
  }

  GetPlacementMenteeAttendance(uid: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementMenteeAttendanceDetails?regNo=' + uid,
      { headers },
    );
  }

  GetPlacementMenteeAttendanceDuplicate(uid: any): Observable<any> {
    let token = this.storageService.getUserduplicate('duplicateUser');
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementMenteeAttendanceDetails?regNo=' + uid,
      { headers },
    );
  }

  GetPlacementMenteeamcatScore(uid: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementMenteeAmcatScoreDetails?regNo=' + uid,
      { headers },
    );
  }

  GetPlacementMenteeamcatScoreDuplicate(uid: any): Observable<any> {
    let token = this.storageService.getUserduplicate('duplicateUser');
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementMenteeAmcatScoreDetails?regNo=' + uid,
      { headers },
    );
  }

  GetPlacementMenteeamcatLevelScore(uid: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementMenteeAmcatScoreLevelDetails?regNo=' +
        uid,
      { headers },
    );
  }

  GetPlacementMenteeamcatLevelScoreDuplicate(uid: any): Observable<any> {
    let token = this.storageService.getUserduplicate('duplicateUser');
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementMenteeAmcatScoreLevelDetails?regNo=' +
        uid,
      { headers },
    );
  }

  GetPlacementMenteeSkillDetails(uid: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementMenteeSkillSetDetails?regNo=' + uid,
      { headers },
    );
  }

  GetPlacementMenteeSkillDetailsDuplicate(uid: any): Observable<any> {
    let token = this.storageService.getUserduplicate('duplicateUser');
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementMenteeSkillSetDetails?regNo=' + uid,
      { headers },
    );
  }

  GetPlacementMenteeUpComingDrives(uid: any, batchYear: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementMentorUpcomingDrives?uid=' +
        uid +
        '&batchYear=' +
        batchYear,
      { headers },
    );
  }

  GetPlacementMenteeUpComingDrivesDuplicate(
    uid: any,
    batchYear: any,
  ): Observable<any> {
    let token = this.storageService.getUserduplicate('duplicateUser');
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementMentorUpcomingDrives?uid=' +
        uid +
        '&batchYear=' +
        batchYear,
      { headers },
    );
  }

  GetPlacementMentorDetails(uid: any, batchYear: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementMentorDetails?uid=' +
        uid +
        '&batchYear=' +
        batchYear,
      { headers },
    );
  }

  GetPlacementMentorDetailsDuplicate(
    uid: any,
    batchYear: any,
  ): Observable<any> {
    let token = this.storageService.getUserduplicate('duplicateUser');
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementMentorDetails?uid=' +
        uid +
        '&batchYear=' +
        batchYear,
      { headers },
    );
  }

  GetPlacementMentorDetailHOS(
    uid: any,
    schoolid: any,
    batchYear: any,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementHOSMenteeDetails?uid=' +
        uid +
        '&schoolid=' +
        schoolid +
        '&batchYear=' +
        batchYear,
      { headers },
    );
  }

  PlacementDashboard(sessionId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementDashboard?sessionId=' + sessionId,
      { headers },
    );
  }

  PlacementCOCTargetAch(sessionId: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementCOCTargetAch?sessionId=' + sessionId,
      { headers },
    );
  }

  getPlacementSelectionDetails(batchYear: any, regnos: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementMenteeSelectionDetails?batchYear=' +
        batchYear +
        '&regno=' +
        regnos,
      { headers },
    );
  }

  getPlacementSelectionDetailsDuplicate(
    batchYear: any,
    regnos: any,
  ): Observable<any> {
    let token = this.storageService.getUserduplicate('duplicateUser');
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementMenteeSelectionDetails?batchYear=' +
        batchYear +
        '&regno=' +
        regnos,
      { headers },
    );
  }

  GetPlacementDemographyData(batchYear: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API + 'api/Placement/PlacementDemographyData?batchYear=' + batchYear,
      { headers },
    );
  }

  GetPlacementInternationalDemographyData(batchYear: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementInternationalDemographyData?batchYear=' +
        batchYear,
      { headers },
    );
  }

  GetPlacementStream(): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(AUTH_API + 'api/Placement/PlacementStream', {
      headers,
    });
  }

  PlacementCOCTargetAchNew(
    sessionId: any,
    type: string,
    loginUid: number,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementCOCTargetAch?sessionId=' +
        sessionId +
        '&type=' +
        type +
        '&loginUid=' +
        loginUid,
      { headers },
    );
  }

  GetPlacementOfferCredit(
    sessionId: number,
    uid: number,
    category: string,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementOfferCredit?sessionId=' +
        sessionId +
        '&uid=' +
        uid +
        '&category=' +
        category,
      { headers },
    );
  }

  GetPlacementTargetDetails(sessionId: number, uid: number): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementTargetDetails?sessionId=' +
        sessionId +
        '&uid=' +
        uid,
      { headers },
    );
  }

  GetPlacementUniqueOfferCredit(
    sessionId: number,
    uid: number,
    category: string,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementUniqueOfferCredit?sessionId=' +
        sessionId +
        '&uid=' +
        uid +
        '&category=' +
        category,
      { headers },
    );
  }

  PlacementGetFacultySchools(facultycode: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementGetFacultySchools?facultycode=' +
        facultycode,
      { headers },
    );
  }

  PlacementGetMentorSchoolWise(
    facultycode: any,
    schoolid: any,
    batchYear: any,
  ): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.get(
      AUTH_API +
        'api/Placement/PlacementGetMentorSchoolWise?facultycode=' +
        facultycode +
        '&schoolid=' +
        schoolid +
        '&batchYear=' +
        batchYear,
      { headers },
    );
  }

  PlacementMentorUser(mentorUID: any): Observable<any> {
    debugger;
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');

    //httpOptions.headers.set('Authentication', 'Bearer ' + token);
    return this.http.post(
      AUTH_API + 'api/Placement/PlacementMentorUser',
      mentorUID,
      { headers },
    );
  }

  PlacementBulkOfferRejectionUpload(OfferAcceptance: any): Observable<any> {
    let token = this.storageService.getUser();
    let headers = new HttpHeaders()
      .set('Authorization', 'Bearer ' + token)
      .set('Content-Type', 'application/json');
    return this.http.post(
      AUTH_API + 'api/Placement/PlacementBulkOfferRejectionUpload',
      OfferAcceptance,
      { headers },
    );
  }
}
