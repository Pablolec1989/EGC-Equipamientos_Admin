import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Product } from '../../product.interface';
import { ProductService } from '../../product.service';
import { SharedModule } from '../../../../shared/modules/shared-module';
import { UtilsService } from '../../../../shared/utils.service';


@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule
  ],
  styleUrl: `./product-form.component.css`,
  templateUrl: './product-form.component.html',
})
export class ProductFormComponent implements OnInit {

  productForm: FormGroup;
  tituloAccion = 'Agregar Producto';
  botonAccion = 'Guardar';

  constructor(
    private dialogRef: MatDialogRef<ProductFormComponent>,
    @Inject(MAT_DIALOG_DATA) public dataProduct: Product,
    private fb: FormBuilder,
    private productService: ProductService,
    private utilService: UtilsService
  ) {
    this.productForm = this.fb.group({
      id: [dataProduct ? dataProduct.id : null],
      name: [dataProduct ? dataProduct.name : '', Validators.required],
      description: [dataProduct ? dataProduct.description : ''],
      price: [dataProduct ? dataProduct.price : '', Validators.required],
      stock: [dataProduct ? dataProduct.stock : '', Validators.required],
      codEGC: [dataProduct ? dataProduct.codEGC : ''],
      codFab: [dataProduct ? dataProduct.codFab : ''],
      serialCode: [dataProduct ? dataProduct.serialCode : ''],
    });

    if (this.dataProduct != null) {
      this.tituloAccion = 'Editar Producto';
      this.botonAccion = 'Guardar cambios';
    }
  }

  ngOnInit(): void {
    if (this.dataProduct != null) {
      this.productForm.patchValue({
        id: this.dataProduct.id,
        name: this.dataProduct.name,
        description: this.dataProduct.description,
        price: this.dataProduct.price,
        stock: this.dataProduct.stock,
        codEGC: this.dataProduct.codEGC,
        codFab: this.dataProduct.codFab,
        serialCode: this.dataProduct.serialCode,
      })
    };
  }


  saveEditProduct() {
    const product: Product = {
      id: this.dataProduct ? this.dataProduct.id : null,
      name: this.productForm.value.name,
      description: this.productForm.value.description,
      price: this.productForm.value.price,
      stock: this.productForm.value.stock,
      codEGC: this.productForm.value.codEGC,
      codFab: this.productForm.value.codFab,
      serialCode: this.productForm.value.serialCode,
    }

    if (this.dataProduct === null) {
      this.productService.createProduct(product).subscribe({
        next: () => {
          this.utilService.showAlert('Agregado correctamente', "Exito");
          this.dialogRef.close('true');
        },
        error: () => {
          this.utilService.showAlert('Error al agregar', "Error");
        }
      });
    } else {
      this.productService.editProduct(product).subscribe({
        next: () => {
          this.utilService.showAlert('Actualizado correctamente', "Exito");
          this.dialogRef.close('true');
        },
        error: () => {
          this.utilService.showAlert('Error al actualizar', "Error");
        }
      });
    }
  }



}
