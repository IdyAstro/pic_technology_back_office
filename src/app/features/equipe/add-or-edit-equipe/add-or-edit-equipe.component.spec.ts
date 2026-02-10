import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrEditEquipeComponent } from './add-or-edit-equipe.component';

describe('AddOrEditEquipeComponent', () => {
  let component: AddOrEditEquipeComponent;
  let fixture: ComponentFixture<AddOrEditEquipeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddOrEditEquipeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddOrEditEquipeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
