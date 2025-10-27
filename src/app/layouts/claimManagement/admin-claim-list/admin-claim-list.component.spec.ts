import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminClaimListComponent } from './admin-claim-list.component';

describe('AdminClaimListComponent', () => {
  let component: AdminClaimListComponent;
  let fixture: ComponentFixture<AdminClaimListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminClaimListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminClaimListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
