import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddOrEditProduitComponent } from './add-or-edit-produit.component';

describe('AddOrEditProduitComponent', () => {
  let component: AddOrEditProduitComponent;
  let fixture: ComponentFixture<AddOrEditProduitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddOrEditProduitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddOrEditProduitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
