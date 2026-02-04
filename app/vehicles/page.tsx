import Link from "next/link";
import { getAllVehicles } from "@/lib/vehicles";

// SSG: página estática — dados resolvidos em tempo de build
export const dynamic = "force-static";

export const metadata = {
  title: "Veículos | Vehicles Store",
  description: "Listagem de veículos disponíveis.",
};

export default function VehiclesPage() {
  const vehicles = getAllVehicles();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-16 px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-sm text-zinc-600 dark:text-zinc-400 hover:underline mb-8 inline-block"
        >
          ← Voltar
        </Link>
        <h1 className="text-3xl font-semibold text-black dark:text-zinc-50 mb-8">
          Veículos
        </h1>
        <ul className="space-y-4">
          {vehicles.map((v) => (
            <li key={v.id}>
              <Link
                href={`/vehicles/${v.id}`}
                className="block rounded-lg border border-zinc-200 dark:border-zinc-800 p-4 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              >
                <span className="font-medium text-black dark:text-zinc-50">
                  {v.brand} {v.name}
                </span>
                <span className="text-zinc-600 dark:text-zinc-400 ml-2">
                  {v.year} · R$ {v.price.toLocaleString("pt-BR")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
