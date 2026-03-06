import { Routes } from "@angular/router";
import { ClientFormComponent } from "./components/client-form/client-form.component";

export const ClientRoutes : Routes = [
  {
    path: "new",
    component: ClientFormComponent
  }
]

export default ClientRoutes;