import { Component, OnInit } from '@angular/core';
import { Produits } from '../produits';
import { environment } from '../../../../environments/environment';
import { ModalService } from '../../../shared/services/modal.service';

@Component({
  selector: 'app-detail-produit',
  imports: [],
  templateUrl: './detail-produit.component.html',
  styleUrl: './detail-produit.component.css'
})
export class DetailProduitComponent implements OnInit {

  protected produit!: Produits;
  protected imgSrc: string = "";

  constructor(private modalService: ModalService) { }

  ngOnInit(): void {
    this.produit = this.modalService.modalData().produit;
    this.imgSrc = `${environment.apiUrl}/public/produits/img/${this.produit.photoUrl}`;
  }

}
