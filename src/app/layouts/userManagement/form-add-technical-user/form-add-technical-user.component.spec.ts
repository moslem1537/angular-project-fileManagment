import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAddTechnicalUserComponent } from './form-add-technical-user.component';

describe('FormAddTechnicalUserComponent', () => {
  let component: FormAddTechnicalUserComponent;
  let fixture: ComponentFixture<FormAddTechnicalUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormAddTechnicalUserComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAddTechnicalUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
