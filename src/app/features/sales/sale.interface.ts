export interface SaleRequest {
  customerId:         string;
  saleItemRequest: SaleItemRequest[];
}

export interface SaleItemRequest {
  productId:      string;
  quantity:       number;
}

export interface SaleItemResponse {
  product:     string;
  quantity:    number;
  unitPrice?:     number;
  subTotal?:      number;
}

export interface SaleResponse {
  id:             string;
  customerName:   string;
  totalAmount:    number;
  saleItemResponse:      SaleItemResponse[];
  registrationDate: string;
}


