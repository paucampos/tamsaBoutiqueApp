export interface Comprobante {
  id: string;
  nombre: string;
  tipo: string;
  tamano: number;
  fecha: string;
  archivo: Blob; // almacena el contenido binario del archivo
}
