
export interface TallaProducto {
  nombre: string;
  stock: number;
}

export interface VarianteProducto {
  id: string;
  color: string;
  hex: string;
  imagenes: string[];
  tallas: TallaProducto[];
}

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  variantes: VarianteProducto[];
}
