import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormEditFolderComponent } from './form-edit-folder.component';

describe('FormEditFolderComponent', () => {
  let component: FormEditFolderComponent;
  let fixture: ComponentFixture<FormEditFolderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormEditFolderComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormEditFolderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
