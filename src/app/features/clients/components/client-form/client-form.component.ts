import { CommonModule } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ClientService } from '../../client.service';
import { UtilsService } from '../../../../shared/utils.service';
import { SharedModule } from '../../../../shared/modules/shared-module';
import { Customer, CustomerRequest } from '../../client.interface';
import { CustomerLocationComponent } from "../../customer-location/customer-location.component";
import { CustomerLocation } from '../../customer-location/location.interface';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule,
    CustomerLocationComponent
],
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.css',
})
export class ClientFormComponent implements OnInit {

  customerForm: FormGroup = new FormGroup({});
  tituloAccion = 'Agregar Producto';
  botonAccion = 'Guardar';

  constructor(
    @Inject(MAT_DIALOG_DATA) public dataCustomer: Customer,
    private dialogRef: MatDialogRef<ClientFormComponent>,
    private fb: FormBuilder,
    private clientService: ClientService,
    private utilService: UtilsService)
    {
      this.customerForm = this.fb.group({
        name: ['', Validators.required],
        lastName: [''],
        email: ['', Validators.email],
        phoneNumber: [''],
        location: this.fb.group({
          address: [''],
          provincia: [null],
          departamento: [null],
          localidad: [null]
        })
      })

      if (this.dataCustomer != null) {
        this.tituloAccion = 'Editar';
        this.botonAccion = 'Guardar cambios';
      }
    }


  ngOnInit(): void {
    if (this.dataCustomer != null) {
      this.customerForm.patchValue({
        name: this.dataCustomer.name,
        lastName: this.dataCustomer.lastName,
        email: this.dataCustomer.email,
        phoneNumber: this.dataCustomer.phoneNumber,
        location: this.dataCustomer.location ? {
          address: this.dataCustomer.location.address,
          provincia: this.dataCustomer.location.provincia,
          departamento: this.dataCustomer.location.departamento,
          localidad: this.dataCustomer.location.localidad
        } : null
      });
    }
  }

  get locationForm(): FormGroup | null {
    const locationControl = this.customerForm.get('location');
    return locationControl instanceof FormGroup ? locationControl : null;
  }


  saveEditClient() {

    const customer: CustomerRequest = {
      id: this.dataCustomer ? this.dataCustomer.id : null,
      name: this.customerForm.value.name,
      lastName: this.customerForm.value.lastName,
      email: this.customerForm.value.email,
      phoneNumber: this.customerForm.value.phoneNumber,
      }
    };

    onlocationSelected(location: CustomerLocation) {
    if (this.locationForm) {
      this.locationForm.patchValue({
        address: location.address,
        provincia: location.provincia,
        departamento: location.departamento,
        localidad: location.localidad
      });
    }
  }
}



