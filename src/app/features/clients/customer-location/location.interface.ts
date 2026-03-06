export interface CustomerLocation {
  id?:           null | string;
  address?:      null | string;
  provincia?:    Provincia | null;
  departamento?: Departamento | null;
  localidad?:    Localidad | null;
}

export interface CustomerLocationRequest {
  address?:      null | string;
  provinciaId?:    number | null;
  departamentoId?: number | null;
  localidadId?:    number | null;
}

export interface Provincia {
  id:            number;
  nombre?:        string | null;
}

export interface Departamento {
  id:          number;
  nombre?:      string | null;
}

export interface Localidad {
  id:             number;
  nombre?:         string | null;
}