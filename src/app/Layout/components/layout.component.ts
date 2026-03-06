import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SharedModule } from '../../shared/modules/shared-module';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CustomerLocationComponent } from "../../features/clients/customer-location/customer-location.component";

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule,
    RouterOutlet,
    RouterLink,
],
  templateUrl: './Layout.component.html',

})
export class LayoutComponent { }
