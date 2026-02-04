
import Navbar from "./components/navbar/navbar";
import About from "./components/about/about";

// SSG: página estática (gerada em tempo de build)
export const dynamic = "force-static";

export default function Home() {
	return (
		<div>
			<Navbar />
      <About />
			{/* <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
				<main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
					<Image
						className="dark:invert"
						src="/next.svg"
						alt="Next.js logo"
						width={100}
						height={20}
						priority
					/>
					<div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
						<h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
							Vehicles Store (SSG)
						</h1>
						<p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
							Páginas geradas estaticamente em tempo de build. Navegue para a
							listagem de veículos.
						</p>
					</div>
					<div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
						<Link
							href="/vehicles"
							className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:opacity-90 md:w-48"
						>
							Ver veículos
						</Link>
						<Link
							href="/vehicles/1"
							className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-48"
						>
							Exemplo detalhe
						</Link>
					</div>
				</main>
			</div> */}
		</div>
	);
}
