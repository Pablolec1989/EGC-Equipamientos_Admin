import { Routes } from "@angular/router";
import { DashboardComponent } from "./pages/dashboard/dashboard.component";
import { UserComponent } from "./pages/user/user.component";
import { ProductComponent } from "../features/products/pages/product/product.component";
import { LayoutComponent } from "./components/layout.component";
import { ClientComponent } from "../features/clients/pages/client.component";
import { SaleComponent } from "../features/sales/pages/sale/sale.component";
import { SalesHistoryComponent } from "../features/sales/pages/sales-history/sales-history.component";

export const LayoutRoutes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    title: 'Layout',
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent,
        title: 'Dashboard',
      },
      {
        path: 'users',
        component: UserComponent,
        title: 'Usuarios',
      },
      {
        path: 'clients',
        component: ClientComponent,
        title: 'Clientes',
      },
      {
        path: 'products',
        component: ProductComponent,
        title: 'Productos',
      },
      {
        path: 'sales',
        component: SaleComponent,
        title: 'Ventas',
      },
      {
        path: 'sales_history',
        component: SalesHistoryComponent,
        title: "Historial de ventas"
      }
    ]
  }
]

export default LayoutRoutes;
