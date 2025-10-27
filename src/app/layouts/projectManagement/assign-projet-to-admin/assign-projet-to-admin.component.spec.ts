import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignProjetToAdminComponent } from './assign-projet-to-admin.component';

describe('AssignProjetToAdminComponent', () => {
  let component: AssignProjetToAdminComponent;
  let fixture: ComponentFixture<AssignProjetToAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssignProjetToAdminComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignProjetToAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
