import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAddFolderComponent } from './form-add-folder.component';

describe('FormAddFolderComponent', () => {
  let component: FormAddFolderComponent;
  let fixture: ComponentFixture<FormAddFolderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormAddFolderComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAddFolderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
