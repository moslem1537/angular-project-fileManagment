import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubFolderListComponent } from './sub-folder-list.component';

describe('SubFolderListComponent', () => {
  let component: SubFolderListComponent;
  let fixture: ComponentFixture<SubFolderListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SubFolderListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubFolderListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
