import { CommonModule } from '@angular/common';
import { Component, Inject, signal } from '@angular/core';
import { SaleResponse, SaleItemResponse } from '../../sale.interface';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { SharedModule } from '../../../../shared/modules/shared-module';

@Component({
  selector: 'app-sale-detail',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule,
],
  templateUrl: './sale-detail.component.html',
  styleUrl: './sale-detail.component.css'
})
export class SaleDetailComponent {

  displayedColumns: string[] = ['productName', 'quantity', 'unitPrice', 'subTotal'];

  constructor(
    @Inject(MAT_DIALOG_DATA) public dataSale: SaleResponse) {
    }

}
