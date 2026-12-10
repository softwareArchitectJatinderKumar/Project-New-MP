import { Component, Input, OnInit } from '@angular/core';
import { NgbRatingConfig } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/_services/auth.service';
import { AppApiUrls } from 'src/app/app.constant';
import { CohortnetworkService } from 'src/app/_services/cohortnetwork.service';
import { StorageService } from 'src/app/_services/storage.service';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';


@Component({
  selector: 'app-physio-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class PhysioHeaderComponent implements OnInit {
  homeUrl: any;
  loginName: any;
  userData: any;
  // Inside app-physio-header component
@Input() pageTitle: string;
  constructor(private authService: AuthService,   
      private CohortnetworkService: CohortnetworkService,
      private storageService: StorageService,
      private route: ActivatedRoute,
      private deviceService: DeviceDetectorService,

      ) {}
      
      
 ngOnInit()  {

  this.storageService.dataSaved.subscribe(() => {
    this.loginName = this.storageService.getUser();

    if(this.loginName){
      this.getHomeUrl();
      console.log("header" ,)
    }
  });

  }

  getHomeUrl() {
    this.CohortnetworkService.getRoadmap(
     AppApiUrls.API_USERPROFILE_GETHOMEPAGEURL, 
   ).subscribe((data: any) => {
     this.homeUrl = data.item1;
   },
   err => {
     console.error('An error occurred:', err);
 });
 }


}

  // getToken(id: any) {
  //   this.authService.loginTemp(id).subscribe({
  //     next: (data) => {
  //       this.userData = this.storageService.getUser();
  //     },
  //     error: (err) => {
  //       // this.isLoading=0;
  //       // this.errorMessage = err.error.message;
  //       // this.isLoginFailed = true;
  //     },
  //   });
  // }



