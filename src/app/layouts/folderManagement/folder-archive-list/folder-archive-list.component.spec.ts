import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FolderArchiveListComponent } from './folder-archive-list.component';

describe('FolderArchiveListComponent', () => {
  let component: FolderArchiveListComponent;
  let fixture: ComponentFixture<FolderArchiveListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FolderArchiveListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FolderArchiveListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
