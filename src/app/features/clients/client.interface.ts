import { CustomerLocation } from "./customer-location/location.interface";

export interface Customer {
  id?:               string | null;
  name:              string;
  lastName?:         string;
  email?:            string;
  phoneNumber?:      string;
  location?:         CustomerLocation;
}

export interface CustomerRequest {
  id?:               string | null;
  name:              string;
  lastName?:         string;
  email?:            string;
  phoneNumber?:      string;
  location?:         CustomerLocationRequest;
}

export interface CustomerLocationRequest {
  address?:      null | string;
  provinciaId?:    number | null;
  departamentoId?: number | null;
  localidadId?:    number | null;
}

