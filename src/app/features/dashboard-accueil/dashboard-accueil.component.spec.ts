import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardAccueilComponent } from './dashboard-accueil.component';

describe('DashboardAccueilComponent', () => {
  let component: DashboardAccueilComponent;
  let fixture: ComponentFixture<DashboardAccueilComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardAccueilComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardAccueilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
