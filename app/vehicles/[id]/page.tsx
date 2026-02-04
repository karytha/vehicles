import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getVehicleById,
  getAllVehicleIds,
} from "@/lib/vehicles";
import type { Metadata } from "next";

// SSG: gera uma página estática para cada id em tempo de build
export async function generateStaticParams() {
  const ids = getAllVehicleIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const vehicle = getVehicleById(id);
  if (!vehicle) return { title: "Veículo não encontrado" };
  return {
    title: `${vehicle.brand} ${vehicle.name} | Vehicles Store`,
    description: vehicle.description,
  };
}

export const dynamic = "force-static";

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = getVehicleById(id);

  if (!vehicle) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-16 px-8">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/vehicles"
          className="text-sm text-zinc-600 dark:text-zinc-400 hover:underline mb-8 inline-block"
        >
          ← Voltar à listagem
        </Link>
        <article className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-6 bg-white dark:bg-zinc-900">
          <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
            {vehicle.brand} {vehicle.name}
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">
            Ano: {vehicle.year}
          </p>
          <p className="text-lg font-medium text-black dark:text-zinc-50 mt-2">
            R$ {vehicle.price.toLocaleString("pt-BR")}
          </p>
          {vehicle.description && (
            <p className="mt-4 text-zinc-600 dark:text-zinc-400">
              {vehicle.description}
            </p>
          )}
        </article>
      </div>
    </div>
  );
}
