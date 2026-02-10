import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrEditActualityComponent } from './add-or-edit-actuality.component';

describe('AddOrEditActualityComponent', () => {
  let component: AddOrEditActualityComponent;
  let fixture: ComponentFixture<AddOrEditActualityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddOrEditActualityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddOrEditActualityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
