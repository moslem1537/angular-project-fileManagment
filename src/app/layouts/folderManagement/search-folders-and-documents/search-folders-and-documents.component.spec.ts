import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchFoldersAndDocumentsComponent } from './search-folders-and-documents.component';

describe('SearchFoldersAndDocumentsComponent', () => {
  let component: SearchFoldersAndDocumentsComponent;
  let fixture: ComponentFixture<SearchFoldersAndDocumentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchFoldersAndDocumentsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchFoldersAndDocumentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
