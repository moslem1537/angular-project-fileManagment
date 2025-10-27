import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {ProjectService} from "../../services/project.service";
import {Chart,registerables} from "chart.js";
import { CountUp } from 'countup.js';
import {AuthService} from "../../services/auth.service";
import {DocumentService} from "../../services/document.service";
import {DomSanitizer} from "@angular/platform-browser";

Chart.register(...registerables);
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit  {
  documentStat : any;
  userStat : any;
  documentList :any;
  roleUser : any;
  projectsNumber : any;
  projectName : any;

  documentStatNull : boolean;

  showDiag : boolean;



  constructor(private authService : AuthService ,private projectService:ProjectService, private documentService : DocumentService, private sanitizer: DomSanitizer) { }

  ngOnInit(): void {
    this.roleUser = this.authService.getRole();
    this.getDocumentStat();
    this.getUserStat();
    this.getNumberDocumentsByProject();
    this.getLast5Documents();
    this.getProjectsNumber();
    this.getProjectNameByAdmin();


  }
  renderChart1(){
    const backgroundColors = [
      '#FF6384',
      '#808080',
      '#FFCE56',
      '#FF0000',
      '#36A2EB',
      '#4BC0C0',
      '#FF9F40'
    ];
    new Chart("piechart", {
      type: 'pie',
      data : {
        datasets: [{
          data: [
            this.documentStat.numberPDFDocument,
            this.documentStat.numberTextDocument,
            this.documentStat.numberImageDocument,
            this.documentStat.numberVideoDocument,
            this.documentStat.numberPowerPointDocument,
            this.documentStat.numberExcelDocument,
            this.documentStat.numberWordDocument
          ],
          backgroundColor: backgroundColors
        }],

        labels: [
          'PDF',
          'Txt',
          'Image',
          'Video',
          'Word',
          'Excel',
          'PowerPoint'
        ]
      },
      options: {

      }
    });
  }
  generateColorArray(count: number): string[] {
    const colors: string[] = [];

    for (let i = 0; i < count; i++) {
      const hue = (i * 137.5) % 360; // Calculer une valeur de teinte unique
      const color = `hsl(${hue}, 70%, 50%)`; // Convertir la teinte en une couleur HSL

      colors.push(color);
    }

    return colors;
  }
  renderChart1SuperAdmin(stat :any){

    const backgroundColors = [
      '#FF6384',
      '#808080',
      '#FFCE56',
      '#FF0000',
      '#36A2EB',
      '#4BC0C0',
      '#FF9F40'
    ];
    new Chart("piechart", {
      type: 'pie',
      data : {
        datasets: [{
          data: stat.formatsCounts,
          backgroundColor: backgroundColors
        }],

        labels: stat.formats
      },
      options: {

      }
    });
  }
  /*renderChart2(stat:any){
    new Chart("piechart1", {
      type: 'bar',
      data: {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        datasets: [{
          label: 'document by month and year',
          data: [250, 150, 1000, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        }],
      },
      options: {
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }*/

  renderChart2(stat:any){
    const colors = this.generateColorArray(stat.projectName.length);
    new Chart("piechart1", {
      type: 'bar',
      data: {
        labels: stat.projectName,
        datasets: [{
          label: 'Documents by project',
          data: stat.numberDocuments,
          //backgroundColor : colors
        }],
      },

      options: {
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }


  areAllAttributesZero(obj: any): boolean {
    for (const key in obj) {
      if (obj.hasOwnProperty(key) && obj[key] !== 0) {
        return false;
      }
    }
    return true;
  }
  getDocumentStat(){
    if(this.roleUser == "Admin") {
      this.projectService.retrieveProjectIdByAdmin().subscribe((projectId:any)=>{
        if(projectId != 999999){
          this.projectService.retrieveDocumentStatByProject(projectId).subscribe((res: any) => {
            console.log("retrieveDocumentStatByProject",res.body)
            this.documentStat = res.body;
            this.documentStatNull = this.areAllAttributesZero(res.body);
            if(!this.documentStatNull){
              this.renderChart1();
            }
          })
        }else{
          console.log("this.documentStat",this.documentStat)
          this.documentStat = null;
        }

      })

    }
    if(this.roleUser == "SuperAdmin"){
      this.projectService.retrieveDocumentStat().subscribe((res: any) => {
        console.log("retrieveDocumentStatSuperAdmin",res.body)
        this.documentStat = res.body;
        this.documentStatNull = this.areAllAttributesZero(res.body);
        console.log("this.documentStatNull",this.documentStatNull)
        if(!this.documentStatNull){
          this.renderChart1SuperAdmin(this.documentStat);
        }
      })
    }
  }

  getLast5Documents(){
    if(this.roleUser == "Admin") {
      this.projectService.retrieveLast5DocumentsByProject().subscribe((res: any) => {
        this.documentList = res.body;
        this.documentList.forEach(document => {
          if(document.format == "Image"){
            this.documentService.retrieveFile(document.fileName).subscribe(blob => {
              document.fileUrl = this.sanitizer.bypassSecurityTrustUrl(window.URL.createObjectURL(blob));
            })
          }
        })
      })
    }
    if(this.roleUser == "SuperAdmin") {
      this.projectService.retrieveLast5Documents().subscribe((res: any) => {
        this.documentList = res.body;
        this.documentList.forEach(document => {
          if(document.format == "Image"){
            this.documentService.retrieveFile(document.fileName).subscribe(blob => {
              document.fileUrl = this.sanitizer.bypassSecurityTrustUrl(window.URL.createObjectURL(blob));
            })
          }
        })
        console.log("this.documentList", this.documentList);
      })
    }
  }

  getUserStat(){
    if(this.roleUser == "Admin") {
      this.projectService.retrieveUserStatByProject().subscribe((res: any) => {
        this.userStat = res;
        console.log("this.userStat",this.userStat);
      })
    }
  }

  getProjectsNumber(){
    if(this.roleUser == "SuperAdmin") {
      this.projectService.retrieveNumberProject().subscribe((res: any) => {
        this.projectsNumber = res.body;
      })
    }
  }

  getProjectNameByAdmin(){
    if(this.roleUser == "Admin") {
      this.projectService.retrieveProjectNameByAdmin().subscribe((res: any) => {
        if(res.status == 200) {
          this.projectName = res.body;
          console.log("this.projectName", res);
        }
        else{
          this.projectName = res.message;
          console.log("this.projectName", res);
        }
      })
    }
  }

  getNumberDocumentsByProject(){
    if(this.roleUser == 'SuperAdmin') {
      this.projectService.retrieveNumberDocumentsByProject().subscribe((res: any) => {
        console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", res.body);
        this.showDiag = true;
        this.renderChart2(res.body);

      })
    }else{
      this.showDiag = false;
    }
  }

}
