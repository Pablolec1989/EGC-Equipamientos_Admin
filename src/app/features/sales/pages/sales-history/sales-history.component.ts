import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import moment from 'moment';
import { SaleDetailComponent } from '../sale-detail/sale-detail.component';
import { MatTableDataSource } from '@angular/material/table';
import { SaleResponse } from '../../sale.interface';
import { MatPaginator } from '@angular/material/paginator';
import { UtilsService } from '../../../../shared/utils.service';
import { SaleService } from '../../sale.service';
import { SharedModule } from '../../../../shared/modules/shared-module';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DATE_FORMATS } from '@angular/material/core';

export const MY_DATE_FORMATS = {
  parse: {
    dateInput: 'DD/MM/YYYY',
  },
  display: {
    dateInput: 'DD/MM/YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Component({
  selector: 'app-sales-history',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule,
    MatDatepickerModule,
  ],
  templateUrl: './sales-history.component.html',
  providers: [
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
  ]
})
export class SalesHistoryComponent implements AfterViewInit {

  searchForm: FormGroup;
  searchOptions: any[] = [
    {value: "date", description: "Fecha"},
    {value: "customerName", description: "Cliente"}
  ];

  displayedColumns: string[] = ['registrationDate', 'customerName', 'totalAmount', 'actions'];
  initialData: SaleResponse[] = [];
  dataListSale = new MatTableDataSource(this.initialData);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog,
    private saleService: SaleService,
    private utilService: UtilsService,
  ){
    this.searchForm = this.fb.group({
      customerName: [''],
      searchFor: ['date'],
      startDate: [""],
      endDate: [""],
    })

    this.searchForm.get('searchFor')?.valueChanges.subscribe(value => {
      this.searchForm.patchValue({
        customerName: "",
        startDate: "",
        endDate: "",
      })
    })
  }

  ngAfterViewInit(): void {
    this.dataListSale.paginator = this.paginator;
  }

  applyFilterTable(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataListSale.filter = filterValue.trim().toLowerCase();
  }

  searchSales(){
    let customerName: string="";
    let startDate: string="";
    let endDate: string= "";

    if(this.searchForm.value.searchFor === "customerName"){
      customerName = this.searchForm.value.customerName.trim();

      if(customerName === ""){
        this.utilService.showAlert("Por favor ingrese un nombre de cliente", "Error");
        return;
      }
    }

    if(this.searchForm.value.searchFor === "date"){
      startDate = moment(this.searchForm.value.startDate).format('DD-MM-YYYY');
      endDate = moment(this.searchForm.value.endDate).format('DD-MM-YYYY');

      if(startDate === "Invalid date" || endDate === "Invalid date"){
        this.utilService.showAlert("Por favor ingrese fechas correctas", "Error");
        return;
      }
    }

    this.saleService.getSalesByFilter(customerName, startDate, endDate)
      .subscribe({
        next: (response) => {
          if(response.isSuccess){
            this.dataListSale.data = response.value;
          } else {
            this.utilService.showAlert(response.error.description, "Error");
          }
        },
        error: (err) => {
          this.utilService.showAlert("Ocurrió un error al obtener las ventas", "Error");
        }
      });
    }

  viewSaleDetail(sale: SaleResponse){
    this.dialog.open(SaleDetailComponent, {
      data: sale,
      width: '700px',
      disableClose: true,
    })
  }
}
