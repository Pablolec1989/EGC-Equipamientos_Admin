import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CustomerLocationComponent } from "../../../features/clients/customer-location/customer-location.component";

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [
    CommonModule,
    CustomerLocationComponent
],
  templateUrl: './user.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserComponent { }
