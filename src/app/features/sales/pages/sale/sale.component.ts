import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import Swal from 'sweetalert2';
import { UtilsService } from '../../../../shared/utils.service';
import { Product } from '../../../products/product.interface';
import { ProductService } from '../../../products/product.service';
import { SaleItemRequest, SaleItemResponse, SaleRequest } from '../../sale.interface';
import { SaleService } from '../../sale.service';
import { SharedModule } from '../../../../shared/modules/shared-module';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import { ClientService } from '../../../clients/client.service';
import { Customer } from '../../../clients/client.interface';
import { map } from 'rxjs';

@Component({
  selector: 'app-sale',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule,
    MatAutocompleteModule
  ],
  templateUrl: './sale.component.html',
  styleUrl: './sale.component.css'
})
export class SaleComponent {

  // Productos
  productList: Product[] = [];
  productListFiltered: Product[] = [];
  productListForSale: SaleItemResponse[] = [];
  paymentTypeList: string[] = ['Efectivo', 'Transferencia'];
  totalSale: number = 0;

  selectedProduct!: Product;
  blockButtonRegister: boolean = false;

  saleItemForm: FormGroup;
  displayedColumns: string[] = ['productName', 'quantity', 'unitPrice', 'subTotal', 'actions'];
  saleDetailsDataSource = new MatTableDataSource<SaleItemResponse>(this.productListForSale);

  //Clientes
  clientList: Customer[] = [];
  selectedClient!: Customer;

// Devolver productos filtrados
  returnProductsFromFilter(search: any): Product[] {
    const searchTerm = typeof search === 'string' ? search.toLowerCase() : search.name.toLowerCase();
    return this.productList
      .filter(product => product.name.toLowerCase().includes(searchTerm));
  }

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private customerService: ClientService,
    private saleService: SaleService,
    private utilService: UtilsService
  ) {

    this.saleItemForm = this.fb.group({
      product: ['', Validators.required],
      customer: ['', Validators.required],
      unitPrice: [0],
      quantity: [1, [Validators.required, Validators.min(1)]],
      subTotal: [0],
    });

    this.productService.getProducts().subscribe({
      next: (data) => {
        const list = data.value as Product[];
        //Aca se podria filtrar por productos activos y con stock
        this.productList = list.filter(product => product.stock > 0);
      },
      error: (err) => {
        console.error('Error fetching products:', err);
        this.utilService.showAlert('Error fetching products. Please try again later.', 'Error');
      }
    });

    this.saleItemForm.get('product')?.valueChanges.subscribe(value => {
      this.productListFiltered = this.returnProductsFromFilter(value);
    });

    this.customerService.getClients().subscribe({
      next: (data) => {
        const list = data.value as Customer[];
        console.log("clientes:", list)
        this.clientList = list;
      },
      error: (err) => {
        console.error('Error fetching clients:', err);
        this.utilService.showAlert('Error fetching clients. Please try again later.', 'Error');
      }
    });
  }

  showCustomer(customer: Customer): string {
    return customer.name;
  }

  showProduct(product: Product): string {
    return product.name;
  }

  productForSale(product: any) {
    this.selectedProduct = product;
    const maxStock = product.stock;
    this.saleItemForm.get('quantity')?.setValidators(
      [
        Validators.required, 
        Validators.min(1), 
        Validators.max(maxStock)
      ]);
      this.saleItemForm.get('quantity')?.updateValueAndValidity();


    this.selectedProduct = product.option.value;
  }

  customerForSale(event: any) {
    this.selectedClient = event.option.value;
  }


  addProductToSale() {
    const quantity: number = this.saleItemForm.value.quantity;
    const unitPrice: number = this.saleItemForm.value.product.price;
    const subTotal: number = quantity * unitPrice;

    if(quantity > this.selectedProduct.stock) {
      this.utilService
        .showAlert(`La cantidad seleccionada excede el stock del producto. Stock disponible:
          ${this.selectedProduct.stock}`, 'Error');
      return;
    }
    else{
      this.totalSale += subTotal;
    }


    this.productListForSale.push({
      product: this.selectedProduct.name,
      quantity: quantity,
      unitPrice: unitPrice,
      subTotal: subTotal
    })

    this.saleDetailsDataSource = new MatTableDataSource<SaleItemResponse>(this.productListForSale);

    this.saleItemForm.patchValue({
      product: '',
      quantity: '',
    });
  }

  deleteProduct(saleItem: SaleItemResponse) {
    this.totalSale -= saleItem.quantity * this.productList.find(product => product.name === saleItem.product)?.price!;
    this.productListForSale = this.productListForSale.filter(item => item !== saleItem);
    this.saleDetailsDataSource = new MatTableDataSource<SaleItemResponse>(this.productListForSale);
  }

  createSaleItemRequest(): SaleItemRequest[] {
    return this.productListForSale.map(item => {
      const product = this.productList.find(p => p.name === item.product);
      return {
        productId: product?.id!,
        quantity: item.quantity
      }
    });
  }

  //Registrar venta
  saleRegister() {
    const saleItemsRequest = this.createSaleItemRequest();

    if (this.productListForSale.length > 0) {
      this.blockButtonRegister = true;

      const saleRequest = {
        customerId: this.selectedClient.id!,
        saleItemRequest: saleItemsRequest
      }

      this.saleService.createSale(saleRequest).subscribe({
        next: () => {
          this.utilService.showAlert('Venta registrada correctamente!', 'Success');
          this.productListForSale = [];
          this.totalSale = 0;
          this.productListForSale = [];
          this.saleDetailsDataSource = new MatTableDataSource<SaleItemResponse>(this.productListForSale);

          Swal.fire({
            icon: 'success',
            title: 'Venta registrada',
            text: 'La venta ha sido registrada exitosamente.',
          })
        },
        error: (err) => {
          console.error('Error registering sale:', err);
          this.utilService.showAlert('Error al registrar venta.', 'Error');
          this.blockButtonRegister = false;
        }
      });
    }
  }




}

