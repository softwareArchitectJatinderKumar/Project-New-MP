import { environment } from 'src/environments/environment';
export class AppApiUrls {
  // public static   API_COHORT_GETSTUDENTDETAILS   = 'https://projectsapi.lpu.in/api/Cohort/GetStudentDetails'
  // public static   API_COHORT_GETCOHORTS  = 'https://projectsapi.lpu.in/api/Cohort/GetCohorts';
  // public static  API_COHORT_GETCOHORTSKILLSOURCE  = 'https://projectsapi.lpu.in/api/Cohort/GetSkillSources';
  // public static API_COHORT_GETCOMPANIES  = 'https://projectsapi.lpu.in/api/Cohort/GetCompanies';
  // public static API_COHORT_GETSTUDENTTERMSROADMAP = 'https://projectsapi.lpu.in/api/Cohort/GetStudentTermsRoadmap';
  // public static API_COHORT_GETSTUDENTROADMAPCOURSES= 'https://projectsapi.lpu.in/api/Cohort/GetStudentRoadmapCourses'
  // public static   API_ALUMNI_SAVEALUMNIPROFILE  = 'https://projectsapi.lpu.in/api/Alumni/SaveAlumniProfile';
  // public static   API_ALUMNI_GETALUMNIPOFILE = 'https://projectsapi.lpu.in/api/Alumni/GetAlumniProfile';
  // public static API_PARENT_PARENTCONTACTLIST  ='https://projectsapi.lpu.in/api/Parent/ParentContactList';
  // public static API_PARENT_UPDATECONTACT  ='https://projectsapi.lpu.in/api/Parent/UpdateContact';

  static API_CPESTUDENT_GETBACKTOBASIC(API_CPESTUDENT_GETBACKTOBASIC: any) {
    throw new Error('Method not implemented.');
  }

  public static API_COHORT_GETSTUDENTDETAILS =
    'http://172.17.18.153:220/api/Cohort/GetStudentDetails';
  public static API_COHORT_GETCOHORTS =
    'http://172.17.18.153:220/api/Cohort/GetCohorts';
  public static API_COHORT_GETCOHORTSKILLSOURCE =
    'http://172.17.18.153:220/api/Cohort/GetSkillSources';
  public static API_COHORT_GETCOMPANIES =
    'http://172.17.18.153:220/api/Cohort/GetCompanies';
  public static API_COHORT_SAVESTUDENTCOHORT =
    'http://172.17.18.153:220/api/Cohort/SaveStudentCohorts';
  public static API_COHORT_SAVECOMPANY =
    'http://172.17.18.153:220/api/Cohort/SaveCompany ';
  public static API_COHORT_SAVEADDMORESKILL =
    'http://172.17.18.153:220/api/Cohort/SaveAddMoreSkill';
  public static API_COHORT_SAVETIMELINE =
    'http://172.17.18.153:220/api/Cohort/SaveTimeline ';
  public static API_COHORT_SAVESTUDENTCOHORTS =
    'http://172.17.18.153:220/api/Cohort/SaveStudentCohorts  ';
  public static API_COHORT_GETSTUDENTTERMSROADMAP =
    'http://172.17.18.153:220/api/Cohort/GetStudentTermsRoadmap';
  public static API_COHORT_GETSELECTEDCOHORTS =
    'http://172.17.18.153:220/api/Cohort/GetSelectedCohorts';
  public static API_COHORT_GETSTUDENTROADMAPCOURSES =
    'http://172.17.18.153:220/api/Cohort/GetStudentRoadmapCourses';
  public static API_COHORT_CERTIFICATE =
    'http://172.17.18.153:220/api/Cohort/Certificate';
  public static API_ALUMNI_SAVEALUMNIPROFILE =
    'http://172.17.18.153:220/api/Alumni/SaveAlumniProfile';
  public static API_ALUMNI_GETALUMNIPOFILE =
    'http://172.17.18.153:220/api/Alumni/GetAlumniProfile';
  public static API_PARENT_PARENTCONTACTLIST =
    'http://172.17.18.153:220/api/Parent/ParentContactList';
  public static API_PARENT_UPDATECONTACT =
    'http://172.17.18.153:220/api/Parent/UpdateContact';
  public static API_ALUMNI_GETMENTORDETAILS =
    'http://172.17.18.153:220/api/Alumni/GetMentorDetails?RegNo=10800042';
  public static API_CPESTUDENT_GETCOMPETITVEEXAM =
    'http://172.17.18.153:220/api/CPEStudent/GetCompetitiveExam';
  public static API_ALUMNI_SAVECOMMUNITYSERVICE_ACTIVITIES =
    'http://172.17.18.153:220/api/Alumni/SaveCommunityServiceActivities';
  public static API_ALUMNI_GETCOMMUNITY_SERVICEACTIVITY =
    'http://172.17.18.153:220/api/Alumni/GetCommunityServiceActivities';
  public static API_ALUMNI_UPDATECOMMUNITY_ACTIVITY =
    'http://172.17.18.153:220/api/Alumni/UpdateCommunityServiceActivities';
  public static API_ALUMNI_UPDATECOMMUNITY =
    'http://172.17.18.153:220/api/Alumni/UpdateCommunityServiceActivitiesModel';
  public static API_ALUMNI_GETACEDEMIC_YEAR =
    'http://172.17.18.153:220/api/Alumni/GetAcedemicYear';
  public static API_STUDENT_GETPOELEMENTS =
    'http://172.17.18.153:220/api/Student/GetPOElements?type=2';
  public static API_STUDENT_GETPROGRAM_ORIENTATIONDATA =
    'http://172.17.18.153:220/api/Student/GetProgramOrientationData';
  public static API_STUDENT_GETGAMIFICATION_SECTIONLIST =
    'http://172.17.18.153:220/api/Student/GetGamificationSectionList';
  public static API_STUDENT_GETSTUDENTFORALLOCATION =
    'http://172.17.18.153:220/api/Student/GetStudentsForallocation';
  public static API_STUDENT_SAVEALLOCATEDEELEMENT =
    'http://172.17.18.153:220/api/Student/SaveAllocatedElements';
  public static API_STUDENT_SAVETECHDETECTIVE =
    'http://172.17.18.153:220/api/Student/SaveTechDetective';
  public static API_STUDENT_GETPROGRAM_ORIENTATIONDATA8 =
    '  http://172.17.18.153:220/api/Student/GetProgramOrientationData';
  public static API_ALUMNI_GETALUMNICONTDATA =
    'http://172.17.18.153:220/api/Alumni/GetAlumniContData';
  public static API_ALUMNI_GETALUMNIFINANCIALCONTRI =
    'http://172.17.18.153:220/api/Alumni/GetAlumniFinancialContr';
  public static API_COHORT_GETCOHORTCOURSESTATUS =
    'http://172.17.18.153:220/api/Cohort/GetCohortCourseStatus';
  public static API_USERPROFILE_GETHOMEPAGEURL =
    'http://172.17.18.153:220/api/UserProfile/GetHomePageUrl';
  public static API_BACKLOG_GETBACKLOGDATES =
    ' http://172.17.18.153:220/api/Backlog/GetBacklogDates';
  public static API_BACKLOG_GETSTUDENTCOURSEDETAILS =
    'http://172.17.18.153:220/api/Backlog/GetStudentCourseDetails';
  public static API_BACKLOG_SAVEBACKLOGPREFRENCEDETAILS =
    'http://172.17.18.153:220/api/Backlog/SaveBacklogPreferenceDetails';
  public static API_VIEW_DETAIL =
    'http://172.17.18.153:220/api/LabExt/ViewDetails?RefNo=';
  public static API_STUDENT_LABAPPLICATION =
    'http://172.17.18.153:220/api/LabExt/LabApplication';
  public static API_LABEXT_LABEQUIPMENT =
    'http://172.17.18.153:220/api/LabExt/LabEquipments';
  public static API_GET_LPUHOLIDAYS =
    'http://172.17.18.153:220/api/LabExt/getHolidays';
  public static API_STATUS_LABAPPLICATION =
    'http://172.17.18.153:220/api/LabExt/GetlaballotmentStatus'; //10800007
  public static API_GET_TIME_SLOT =
    'http://172.17.18.153:220/api/LabExt/GetTime?Pcase=';
  public static API_LABEXT_PENDINGREQUEST_FORAPPROVAL =
    'http://172.17.18.153:220/api/LabExt/PendingRequestsForApproval';
  public static API_PHDINDUCTION_GETPHDQR =
    'http://172.17.18.153:220/api/PhdInduction/GetPhdQR';
  public static API_LABEXT_VIEWAUTHORITYHISTORY =
    'http://172.17.18.153:220/api/LabExt/ViewAuthorityHistory';
  public static API_PHDINDUCTION_GETPHDINDUCTIONLIST =
    'http://172.18.12.105:2043/api/PhdInduction/GetPhdInductionList';
  public static API_PHDINDUCTION_GETPHDINDUCTIONQUESANDANSLIST =
    'http://172.18.12.105:2043/api/PhdInduction/GetPhdInductionQuesAndAnswList';
  public static API_PHDINDUCTION_GETPHDINDUCTIONQUESANDANSWLIST =
    'http://172.18.12.105:2043/api/PhdInduction/GetPhdInductionQuesAndAnswList';
  public static API_LABEXT_GETAUTHORITY =
    'http://172.17.18.153:220/api/LabExt/GetAuthority';
  public static Api_APPROVELLAB_EXTENSION =
    'http://172.17.18.153:220/api/LabExt/ApproveLabExtension';
  public static Api_LABEXT_GETLABNAMES =
    'http://172.17.18.153:220/api/LabExt/GetLabNames';
  public static API_GetPhdInductionDetails =
    'http://172.17.18.153:220/api/PhdInduction/GetPhdInductionDetails';
  public static API_CPESTUDENT_GETPEPRESULT =
    'http://172.17.18.153:220/api/CPEStudent/GetPEPResult';
  public static API_CPESTUDENT_GETAMCATSCORES =
    'http://172.17.18.153:220/api/CPEStudent/GetAmcatScores';
  public static API_CPESTUDENT_GETAMCATLEVELS =
    'http://172.17.18.153:220/api/CPEStudent/GetAmcatLevels';
  public static API_CPESTUDENT_GETSTUDENTDETAILSTRAINING =
    'http://172.17.18.153:220/api/CPEStudent/GetStudentDetailsTraining';
  public static API_CPESTUDENT_GETSTUDENTELEMENTBACKTOBASIC =
    'http://172.17.18.153:220/api/CPEStudent/GetStudentElementBackToBasics';
  public static API_CPESTUDENT_GETSTUDENTELEMENTTENTOTHRIVERESULT =
    'http://172.17.18.153:220/api/CPEStudent/GetStudentElementTenToThriveResult';
  public static API_CPESTUDENT_studentdetail =
    'http://172.17.18.153:220/api/CPEStudent/StudentDetail';
  public static API_CPESTUDENT_GETIMAGE =
    'http://172.17.18.153:220/api/CPEStudent/GetImage';
  public static API_COHORT_VALIDATEREGNO =
    'http://172.17.18.153:220/api/LabExt/ValidateRegNo';
  public static API_COHORT_GETPROGRAMSBYUID =
    'http://172.17.18.153:220/api/Cohort/GetProgramsByUid';
  public static API_COHORT_GETEXTERNALSOURCESKILLS =
    'http://172.17.18.153:220/api/Cohort/GetExternalSourceSkills';
  public static API_COHORT_GETSTUEXTCOHDETAIL =
    'http://172.17.18.153:220/api/Cohort/GetStuExtCohDetail';
  public static API_COHORT_GETSTUOVERALLPERFORMANCE =
    'http://172.17.18.153:220/api/Cohort/GetStuOverAllPerformance';
  public static API_COHORT_GETINTERNALSOURCESKILLS =
    'http://172.17.18.153:220/api/Cohort/GetInternalSourceSkills';
  public static API_CPESTUDENT_GETPERSONALITYQUESTIONS =
    'http://172.17.18.153:220/api/Personality/PersonalityQuestions?UID=31268';
  public static API_CPESTUDENT_GETPERSONALITYRESULT =
    'http://172.17.18.153:220/api/Personality/PersonalityResult?UID=31268';
  public static API_CPESTUDENT_GETPERSONALITYRESPONSE =
    'http://172.17.18.153:220/api/Personality/SavePersonalityResponse';
  public static API_COURSEMAPPING_GETCOURSEMAPPINGLIST =
    'http://172.18.12.123:8083/api/CourseMapping/GetCourseMappingList';
  public static API_COURSEMAPPING_GETSTUDENTDETAILS =
    'http://172.18.12.123:8083/api/CourseMapping/GetStudentDetails';
  public static API_COURSEMAPPING_COMPARECOURSES =
    'http://172.18.12.123:8083/api/CourseMapping/CompareCourses';
  public static API_COURSEMAPPING_SAVECOURSEMAPPING =
    'http://172.18.12.123:8083/api/CourseMapping/SaveCourseMapping';
  public static API_ALUMNI_LISTACHEIVERS =
    'http://172.17.18.153:220/api/Alumni/ListAcheivers';
  public static API_ALUMNI_UPDATEACHEIVERDATA =
    'http://172.17.18.153:220/api/Alumni/UpdateAchieverData';
  public static API_ALUMNI_INSERTACHEIVERDATA =
    'http://172.17.18.153:220/api/Alumni/InsertAchieverData';
  public static API_ALUMNI_GETALUMNIACHIEVERANDSCHOOLS =
    'http://172.17.18.153:220/api/Alumni/GetAlumniAchieverAndSchools';
  public static API_ALUMNI_SHOWALUMNIPUBLISHEDCOUNTS =
    'http://172.17.18.153:220/api/alumni/ShowAlumniPublishedCounts';
  public static API_ALUMNI_GETACHEIVERDETAIL =
    'http://172.17.18.153:220/api/Alumni/GetAcheiversDetail';
  public static API_ALUMNI_DELETEALUMNIACHIEVER =
    'http://172.17.18.153:220/api/Alumni/DeleteAlumniAchiever';
  public static API_INSPECTION_GETEMPLOYEE =
    'http://172.17.18.153:220/api/Inspection/GetEmployee';
  public static API_INSPECTION_GETLABTEACHER =
    'http://172.17.18.153:220/api/Inspection/GetLabTeacher';
  public static API_INSPECTION_SAVELABINSPECTIONDATA =
    'http0://172.17.18.153:220/api/Inspection/SaveLabInspectionData';
  public static API_INSPECTION_GETBLOCKNO =
    'http://172.17.18.153:220/api/Inspection/GetBlockno';
  public static API_INSPECTION_GETLABNO =
    'http://172.17.18.153:220/api/Inspection/GetLabNo';
  public static API_INSPECTION_GETCOURSECODEBYROOMNO =
    'http://172.17.18.153:220/api/Inspection/GetCourseCodeByRoomNo';
  public static API_INSPECTION_GETPRACTICALTOPICS =
    'http://172.17.18.153:220/api/Inspection/GetPracticalTopics';
  public static API_INSPECTION_GETTYPEANDPARAMETERS =
    'http://172.17.18.153:220/api/Inspection/GetTypeAndParameters';
  public static API_ALUMNI_GETALLALUMNIDATA =
    'http://172.17.18.153:220/api/Alumni/GetAllAlumniData';
  public static APi_INSPECTION_HOSTELLIST =
    'http://172.17.18.153:220/api/Inspection/HostelList';
  public static API_INSPECTION_GETCODES =
    'http://172.17.18.153:220/api/Inspection/GetCodes';

  public static API_SEMESTEREXCHANGE_GETSTUDENT =
    'http://172.17.18.153:220/api/CourseMapping/GetStudentForSemExchange';
  public static API_ALUMNI_GETNEXTTERMCOURSES =
    'http://172.17.18.153:220/api/CourseMapping/GetCurrentTermIdAndAllCourse';
  public static API_ALUMNI_GETSETERMS =
    'http://172.17.18.153:220/api/CourseMapping/GetSETerms';
  public static API_SE_GETCOMMITEEMEMBER =
    'http://172.17.18.153:220/api/CourseMapping/GetCommitteeMembers';

  public static API_SE_INSERTEXCHANGEDETAIL =
    'http://172.17.18.153:220/api/CourseMapping/InsertSemExchangeDetails';

  public static API_SE_GETSE_ALLRECORDS =
    'http://172.17.18.153:220/api/CourseMapping/GetPreMapSemesterExchangeAllRecords';

  public static API_SE_VIEWDETAIL =
    'http://172.17.18.153:220//api/CourseMapping/ViewSemExchangeStudentDetail';
  public static API_SE_INSERTCOMITEE_REMARKS =
    'http://172.17.18.153:220/api/CourseMapping/InsertComitteeRemarks';
  public static API_SE_GETPOSTRECORDS =
    'http://172.17.18.153:220/api/CourseMapping/GetPostMapSemesterExchangeAllRecords';
  public static API_SE_VIEWPREMAP_DEATIL =
    'http://172.17.18.153:220/api/CourseMapping/ViewSemExchangePreMapStudentDetail';

  //public static main_path = 'http://172.17.18.153:220/api/StudentProgression/' // pooja ma'am

  public static main_path =
    'https://projectsapi.lpu.in/api/StudentProgression/'; //live

  //  public static main_path = 'http://172.17.18.153:220/api/StudentProgression/'  //  pooja ma'am

  // http://172.18.12.123:3031/

  public static API_GET_STUDENT_PASSOUTYEAR =
    AppApiUrls.main_path + 'GetPassOutYear';
  public static API_GET_SCHOOLNAME = AppApiUrls.main_path + 'GetSchoolName';
  public static API_SAVE_PROGRESSION_DATA =
    AppApiUrls.main_path + 'InsertProgressionData';
  public static API_GET_PROGRESSION_DATA =
    AppApiUrls.main_path + 'GetProgressionData';
  public static API_GET_SCHOOLWISEPROGRESSION_DATA =
    AppApiUrls.main_path + 'GetSchoolWiseProgressionData';
  public static API_GET_ALUMNI_DATA =
    AppApiUrls.main_path + 'GetAluminStudents';
  public static API_GET_ALUMNI_EDIT =
    AppApiUrls.main_path + 'GetStudentDeatilsById/';
  public static API_UPDATE_ALUMNI_DETAIL =
    AppApiUrls.main_path + 'UpdateAluminStudentDetail';
  public static API_DELETE_ALUMNI_STUDENT =
    AppApiUrls.main_path + 'DeleteProgressionDatabyStudentId/';
  public static API_DELETE_SCHOOL_DATA =
    AppApiUrls.main_path + 'DeleteShoolId/';
  public static API_GET_ALL_SCHOOL_DATA =
    AppApiUrls.main_path + 'ExportToExcel';
  public static API_UPLOAD_STUDENT_PROGRESSION_DOCUMENT =
    AppApiUrls.main_path + 'UploadDocument';
  public static FTP_STUDENT_PROGRESSION_PATH =
    'https://files.lpu.in/umsweb/webftp/StudentProgression/Proofs/';

  public static API_SAVE_ELITE_ALUMNI_DATA =
    'http://172.18.12.107:2018/api/EliteAlumni/SaveEliteAlumni';

  public static API_GET_EVALUATION_DATA =
    'http://172.18.12.123:3031/api/TE/GetTeacherEvaluationData';
  public static API_GET_FACULTY_DETAIL =
    'http://172.18.12.123:3031/api/TE/GetFacultyTeacherEvaluationDetails';
  public static API_UPDATE_FACULTY_DETAIL =
    'http://172.18.12.123:3031/api/TE/UpdateTeacherEvaluation';

  public static GET_FACULTY_DETAIL =
    'http://172.18.12.123:3031/api/TE/GetFacultyDetail';
  public static GET_COURSE_DETAIL =
    'http://172.18.12.123:3031/api/TE/GetCourseName';
  public static SAVE_ODL_TEACHER_EVALUATION =
    'http://172.18.12.123:3031/api/TE/SaveodlTeacherEvaluation';

  public static GET_FEEDBACK_QUESTION =
    'http://172.18.12.123:3031/api/TE/GetOdlFeedbackParameters';

  public static SAVE_ODL_FEEDBACK_EVALUATION =
    'http://172.18.12.123:3031/api/TE/SaveodlFeedbackEvaluation';

  public static API_GET_EVALUATION_DQA_DATA =
    'http://172.17.18.153:220/api/TE/GetTeacherEvaluationDqData'; //'http://172.17.18.153:220/api/TE/GetTeacherEvaluationDqData'

  public static GET_ODL_DQQ_UID =
    'http://172.17.18.153:220/api/TE/GetDQAFacultyDetail';
}
// export class AppApiStatusCode {
//     public static RESPONSE_CODE_SUCCESS = 'success';
//     public static RESPONSE_CODE_FAILURE = 'failed';
//   }
