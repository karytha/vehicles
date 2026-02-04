/**
 * Tipos para a aplicação de veículos (SSG).
 * Dados usados em tempo de build para geração estática.
 */

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  year: number;
  price: number;
  image?: string;
  description?: string;
}

export interface VehicleListItem {
  id: string;
  name: string;
  brand: string;
  year: number;
  price: number;
}
