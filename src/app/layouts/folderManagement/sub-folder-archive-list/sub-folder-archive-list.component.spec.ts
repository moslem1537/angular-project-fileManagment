import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubFolderArchiveListComponent } from './sub-folder-archive-list.component';

describe('SubFolderArchiveListComponent', () => {
  let component: SubFolderArchiveListComponent;
  let fixture: ComponentFixture<SubFolderArchiveListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SubFolderArchiveListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubFolderArchiveListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
