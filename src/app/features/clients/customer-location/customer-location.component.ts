import { CommonModule } from '@angular/common';
import { Component, inject, Input, input, OnInit, output, signal } from '@angular/core';
import { SharedModule } from '../../../shared/modules/shared-module';
import { FormBuilder, FormGroup } from '@angular/forms';
import { LocationService } from './location.service';
import { CustomerLocation, Departamento, Localidad, Provincia } from './location.interface';

@Component({
  selector: 'app-customer-location',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule
  ],
  templateUrl: './customer-location.component.html',
})
export class CustomerLocationComponent implements OnInit {

  private locationService = inject(LocationService)
  private fb = inject(FormBuilder);

  provincias = signal<Provincia[]>([]);
  departamentos = signal<Departamento[]>([]);
  localidades = signal<Localidad[]>([]);

  locationForm: FormGroup;

  locationCustomer = output<CustomerLocation>();

  locationCustomerInput = input<CustomerLocation | null>();


  @Input() locationFormInput: FormGroup | null = null;

  constructor(){
    console.log(this.locationCustomerInput)
    this.locationForm = this.fb.group({
      address: [''],
      provincia: [null],
      departamento: [null],
      localidad: [null]
    });
  }

  ngOnInit(): void {


    const provinciaControl = this.locationForm.get('provincia');
    const departamentoControl = this.locationForm.get('departamento');
    const localidadControl = this.locationForm.get('localidad');
  
    this.locationService.getProvincias()
      .subscribe((response) => {
        this.provincias.set(response.value);
      });

      provinciaControl?.valueChanges.subscribe((provinciaId) => {
        if (provinciaId) {
          this.locationService.getDepartamentos(provinciaId).subscribe((response) => {
            this.departamentos.set(response.value);
            departamentoControl?.reset(); 
            localidadControl?.reset();           
          });
        } else {
          this.departamentos.set([]);
          departamentoControl?.reset();
          localidadControl?.reset();
        }
      });
    
      departamentoControl?.valueChanges.subscribe((departamentoId) => {
        if (departamentoId) {
          this.locationService.getLocalidades(departamentoId).subscribe((response) => {
            this.localidades.set(response.value);
            localidadControl?.reset(); // Reiniciar el valor de la localidad
          });
        } else {
          this.localidades.set([]); // Limpiar las localidades si no hay departamento seleccionado
          localidadControl?.reset();
        }
      });
    }


  emitLocation(){
    if(this.locationForm.valid){
      this.locationCustomer.emit({
        address: this.locationForm.get('address')?.value,
        provincia: this.locationForm.get('provincia')?.value,
        departamento: this.locationForm.get('departamento')?.value,
        localidad: this.locationForm.get('localidad')?.value,
      });
    }
  }


}

