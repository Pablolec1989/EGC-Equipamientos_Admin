import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { AfterViewInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { MatCard, MatCardModule } from '@angular/material/card';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../shared/modules/shared-module';
import { UtilsService } from '../../../shared/utils.service';
import { ClientService } from '../client.service';
import { ClientFormComponent } from '../components/client-form/client-form.component';
import { Customer } from '../client.interface';

@Component({
  selector: 'app-client',
  standalone: true,
  imports: [
    CommonModule,
    MatCard,
    MatCardModule,
    SharedModule,
],
  templateUrl: './client.component.html',
})
export class ClientComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = [
    'position',
    'name',
    'lastName',
    'email',
    'phoneNumber',
    'address',
    'provincia',
    'departamento',
    'localidad',
    'actions'];

  initialData: Customer[] = [];
  dataListClients = new MatTableDataSource<Customer>(this.initialData);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  private clientService = inject(ClientService);
  private utilService = inject(UtilsService);
  private dialog = inject(MatDialog);


  ngOnInit(): void {
    this.getCustomersList();
  }

  getCustomersList() {
    this.clientService.getClients().subscribe({
      next: (response) => {
        console.log(response.value);
        this.dataListClients.data = response.value;
      },
      error: (error) => {
        console.error('Error al obtener clientes:', error);
        Swal.fire('Error', 'falló la carga de clientes. Intente mas tarde.', 'error');
      }
    });
  }


  ngAfterViewInit(): void {
    this.dataListClients.paginator = this.paginator;
  }

  applyFilterTable(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataListClients.filter = filterValue.trim().toLowerCase();
  }

  newCustomer() {
    this.dialog.open(ClientFormComponent, {
      disableClose: true,
    }).afterClosed().subscribe(result => {
      if (result === 'true') {
        this.getCustomersList();
      }
    });
  }

  editCustomer(customer: Customer) {
    this.dialog.open(ClientFormComponent, {
      disableClose: true,
      data: customer
    }).afterClosed().subscribe(result => {
      if (result === 'true') {
        this.getCustomersList();
      }
    });
  }

  deleteCustomer(id: string) {
    Swal.fire({
      title: 'Estas seguro?',
      text: "No se puede revertir esta accion!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'Cancelar',
      confirmButtonText: 'Si, eliminar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.clientService.deleteClient(id).subscribe({
          next: () => {
              this.utilService.showAlert("Cliente eliminado correctamente", "Exito");
              this.getCustomersList();
          },
          error: (error) => {
            console.error('Error al eliminar cliente:', error);
            Swal.fire('Error', 'falló la eliminacion del cliente. Intente mas tarde.', 'error');
          }
        });
      }
    });
  }




}
