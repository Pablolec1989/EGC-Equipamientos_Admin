import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UsdQuotationService } from './usd-quotation.service';

@Component({
  selector: 'usd-quotation',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './usd-quotation.component.html',
})
export class UsdQuotationComponent {

  quotationUSD: number | null = null;
  quotationEUR: number | null = null;

  constructor(private usdQuotationService: UsdQuotationService) {}

  ngOnInit(): void {
    this.usdQuotationService.getUsdQuotation().subscribe({
      next: (data) => {
        console.log(data);
        this.quotationUSD = data.rates['ARS'];
      },
      error: (err) => {
        console.error('Error al obtener cootizaciones:', err);
      }
    });
  }


}
