import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class DevToolsDetectionService {
   lastUrls:any;
  constructor(private router: Router) { }

  private isDevToolsOpen(): boolean {
    const threshold = 160;
    const widthThreshold = 100;

    const devToolsOpen = window.outerHeight - window.innerHeight > threshold ||
                         window.outerWidth - window.innerWidth > widthThreshold;

    return devToolsOpen;
  }

  public detectDevTools(): void {
    setInterval(() => {
      if (this.isDevToolsOpen()) {
    
      window.location.href = 'https://ums.lpu.in/lpuums/';
      }
    }, 1000); // Check every second
  }
}