import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.component.html',
  styleUrls: ['./page-header.component.css']
})
export class PageHeaderComponent implements OnInit {
  @Input() headerTitle: string;
  @Input() descriptionHeader: string;
  @Input() imageUrl: string ;

  constructor() { }

  ngOnInit(): void {
  }

}
