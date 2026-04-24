export interface Product {
  _id?: string;
  code?: string;
  name?: string;
  description?: string;
  colors: string[];
  price?: number;
  note?: string;
  temp?: string;
  images: string[];
  measures: string[];
  type: string;
  color?: string;
  deleted?: boolean;
}
