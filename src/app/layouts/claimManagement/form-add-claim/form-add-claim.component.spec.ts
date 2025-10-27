import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormAddClaimComponent } from './form-add-claim.component';

describe('FormAddClaimComponent', () => {
  let component: FormAddClaimComponent;
  let fixture: ComponentFixture<FormAddClaimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormAddClaimComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormAddClaimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
