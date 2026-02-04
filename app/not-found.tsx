import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-black px-8">
      <h1 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-2">
        404
      </h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        Página não encontrada.
      </p>
      <Link
        href="/"
        className="text-sm text-zinc-600 dark:text-zinc-400 hover:underline"
      >
        Voltar ao início
      </Link>
    </div>
  );
}
