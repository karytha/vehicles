/**
 * Camada de dados para SSG.
 * Funções usadas em tempo de build (generateStaticParams, páginas estáticas).
 * Em produção você pode trocar por fetch de API/CMS no build.
 */

import type { Vehicle, VehicleListItem } from "@/types/vehicle";

// Dados de exemplo para geração estática (substitua por API/CMS no build)
const VEHICLES_DATA: Vehicle[] = [
  {
    id: "1",
    name: "Model S",
    brand: "Tesla",
    year: 2024,
    price: 89990,
    description: "Sedan elétrico de alto desempenho.",
  },
  {
    id: "2",
    name: "Civic",
    brand: "Honda",
    year: 2024,
    price: 28500,
    description: "Sedan confiável e econômico.",
  },
  {
    id: "3",
    name: "Corolla",
    brand: "Toyota",
    year: 2023,
    price: 26500,
    description: "Carro popular com ótimo custo-benefício.",
  },
];

/** Lista todos os veículos (para página estática de listagem). */
export function getAllVehicles(): VehicleListItem[] {
  return VEHICLES_DATA.map(({ id, name, brand, year, price }) => ({
    id,
    name,
    brand,
    year,
    price,
  }));
}

/** Retorna um veículo por id (para páginas estáticas [id]). */
export function getVehicleById(id: string): Vehicle | undefined {
  return VEHICLES_DATA.find((v) => v.id === id);
}

/** Retorna todos os ids para generateStaticParams. */
export function getAllVehicleIds(): string[] {
  return VEHICLES_DATA.map((v) => v.id);
}
