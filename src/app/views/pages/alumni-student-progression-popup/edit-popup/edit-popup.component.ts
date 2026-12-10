import {ChangeDetectionStrategy, Component,Inject,OnInit} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CohortnetworkService } from 'src/app/_services/cohortnetwork.service';
import { CohortcommonService } from 'src/app/_services/cohortcommon.service';
import { AuthService } from 'src/app/_services/auth.service';
import { StorageService } from 'src/app/_services/storage.service';
import { AlumniStudentProgressionPopupComponent } from '../alumni-student-progression-popup.component';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppApiUrls } from 'src/app/app.constant';

@Component({
  selector: 'app-edit-popup',
  templateUrl: './edit-popup.component.html',
  styleUrls: ['./edit-popup.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditPopupComponent implements OnInit {
  
  updateForm: FormGroup;
  value: string = '';
  proofStatus: string = '';
  ProgressionStatus: string = '';
  CE :  string = '';
  CeName: string = '';
  CeType : string = '';
  CeYear : string = '';
  showError: boolean = false;
  isLoading: number;
  isLoginFailed: boolean;
  showLoader : boolean; 
 //route: any;
  constructor( public fb: FormBuilder,
    private route: ActivatedRoute,
    private CohortnetworkService: CohortnetworkService,
    private authService: AuthService,
    private storageService: StorageService,
    public _matDialog: MatDialog,
    private CohortcommonService: CohortcommonService,
    private dialogRef: MatDialogRef<AlumniStudentProgressionPopupComponent>
                      , @Inject(MAT_DIALOG_DATA) public data: any ) {
                          //console.log("receivedddddd" , data)
                           this.updateForm = this.fb.group({
                              Vid: [{ value: data[0].regNo, disabled: true }],
                              id : data[0].id,
                              orgnizationName: data[0].orgnizationName,
                              roleTitle: data[0].roleTitle,
                              proofType: data[0].proofType,
                              proofStatus : data[0].proof,
                              progression: data[0].progression,
                              progressionStatus: data[0].progressionStatus ,
                              CE: [data[0].ce,[Validators.pattern(/^\d*$/)]],
                              CeName: data[0].ceName,
                              CeType: data[0].ceType,
                              CeYear: data[0].ceYear
                            });
                       }

                      

  ngOnInit(): void {

    let loginName = this.route.snapshot.params['loginName'];
    if (loginName != '' && loginName != undefined) {
      this.getToken(loginName);
    }

  }

  

   closeDialog() {
    this.dialogRef.close();
  }

  UpdateRow(){
    this.showLoader= true;
    let form = this.updateForm.value
    const reqBody = {
        id :  form.id,
        orgnizationName : form.orgnizationName, 
        roleTitle   : form.roleTitle,
        progression : form.progression,
        proof: form.proofStatus,
        progressionStatus: form.progressionStatus,
        proofType : form.proofType
        ,CE :form.CE
        ,CeName  : form.CeName
        ,CeType : form.CeType
        ,CeYear  : form.CeYear
    };

   // console.log('body', reqBody);
      this.CohortnetworkService.postWithAuth(AppApiUrls.API_UPDATE_ALUMNI_DETAIL, reqBody)
          .subscribe({
            next: (data: any) => {
              this.CohortcommonService.successPopup(data.item1[0].totalRecordInserted + " entry have been updated");
              this.dialogRef.close(data.item1[0].totalRecordInserted)
            },
            error: (error: any) => {
              console.error('An error occurred:', error);
              this.showLoader = false;
            },
            complete: () => {
              this.showLoader = false;
             /// console.log('Request completed');
            }
      });
  }


  getToken(id: any) {
    this.authService.loginTemp(id).subscribe({
      next: (data) => {
        this.storageService.saveUser(data);
      },

      error: (err) => {
        alert("Error" + err);
        console.log(err);
         this.isLoading=0;
         this.isLoginFailed = true;
      },
    });
  }



}
