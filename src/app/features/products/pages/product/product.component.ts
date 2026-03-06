import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { Product } from '../../product.interface';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { ProductService } from '../../product.service';
import { MatDialog } from '@angular/material/dialog';
import Swal from 'sweetalert2';
import { MatCard, MatCardModule } from '@angular/material/card';
import { ProductFormComponent } from '../../components/product-form/product-form.component';
import { UtilsService } from '../../../../shared/utils.service';
import { SharedModule } from '../../../../shared/modules/shared-module';
import { UsdQuotationComponent } from "../../../../shared/usd-quotation/usd-quotation.component";

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    CommonModule,
    MatCard,
    MatCardModule,
    SharedModule,
    UsdQuotationComponent
],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'}
)

export class ProductComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = [
    'position', 
    'serialCode', 
    'codFab', 
    'codEGC', 
    'name', 
    'description', 
    'price', 
    'stock', 
    'actions'];

  initialData: Product[] = [];
  dataListProducts = new MatTableDataSource<Product>(this.initialData);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private productService: ProductService,
    private utilService: UtilsService,
    private dialog: MatDialog,
  ) { }


  getProductList() {
    this.productService.getProducts().subscribe({
      next: (response) => {
        if (response.isSuccess) {
          this.dataListProducts.data = response.value;
          this.dataListProducts.paginator = this.paginator;
        }
      },
      error: (error) => {
        Swal.fire('Error', 'falló la obtencion de productos.');
      }
    });
  }

  ngOnInit(): void {
    this.getProductList();
  }

  ngAfterViewInit(): void {
    this.dataListProducts.paginator = this.paginator;
  }

  applyFilterTable(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataListProducts.filter = filterValue.trim().toLowerCase();
  }

  newProduct() {
    this.dialog.open(ProductFormComponent, {
      disableClose: true,
    }).afterClosed().subscribe(result => {
      if (result === 'true') {
        this.getProductList();
      }
    });
  }


  editProduct(product: Product) {
    this.dialog.open(ProductFormComponent, {
      disableClose: true,
      data: product
    }).afterClosed().subscribe(result => {
      if (result === 'true') {
        this.getProductList();
      }
    });
  }

  deleteProduct(id: string) {
    Swal.fire({
      title: 'Estas seguro?',
      text: "No se puede revertir esta accion!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'Si, eliminar',
      cancelButtonColor: '#d33',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.productService.deleteproduct(id).subscribe({
          next: () => {
            this.getProductList();
            this.utilService.showAlert('Producto eliminado correctamente', 'Exito');
          },
          error: () => {
            Swal.fire('Error', 'falló la eliminacion del producto. Intente mas tarde.', 'error');
          }
        });
      }
    });
  }



}

