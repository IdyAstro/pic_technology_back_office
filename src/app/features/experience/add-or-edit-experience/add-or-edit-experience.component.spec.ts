import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrEditExperienceComponent } from './add-or-edit-experience.component';

describe('AddOrEditExperienceComponent', () => {
  let component: AddOrEditExperienceComponent;
  let fixture: ComponentFixture<AddOrEditExperienceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddOrEditExperienceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddOrEditExperienceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
