import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-black text-white font-bold py-1 px-4">
      <>
        <Image src="/logo.jpeg" alt="Logo" width={100} height={100}  className="rounded-xl"/> 
      </>
      {/* <Link href="/vehicles">Veículos</Link> */}
      <Link href="/vehicles" className="bg-red-800 rounded-xl text-white px-2 py-1 text-center">Contato</Link>
    </nav>
  );
}