import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetrieveProjectComponent } from './retrieve-project.component';

describe('RetrieveProjectComponent', () => {
  let component: RetrieveProjectComponent;
  let fixture: ComponentFixture<RetrieveProjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RetrieveProjectComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RetrieveProjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
