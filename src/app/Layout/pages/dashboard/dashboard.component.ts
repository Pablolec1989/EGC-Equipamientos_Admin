import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CustomerLocationComponent } from "../../../features/clients/customer-location/customer-location.component";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent { }
