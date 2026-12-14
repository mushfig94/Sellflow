export interface Size{
  size: string;
  stock: number;
}

export interface Variant{
  id:number;
  name: string;
  color: string;
  colorHex: string;
  image: string;
  sizes: Size[];
}

export interface ShirtModel{
  id: number;
  name: string;
  price: number;
  currency: string;
  variants: Variant[];
}
