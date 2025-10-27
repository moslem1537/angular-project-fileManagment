import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalUserListComponent } from './technical-user-list.component';

describe('TechnicalUserListComponent', () => {
  let component: TechnicalUserListComponent;
  let fixture: ComponentFixture<TechnicalUserListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TechnicalUserListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechnicalUserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
