import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-50">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
          Gestão Financeira <span className="text-gray-600">Simplificada</span>
        </h1>
        <p className="mt-6 text-xl text-gray-600">
          Controle suas finanças, acompanhe suas despesas e receitas em um só lugar.
        </p>
        <div className="mt-10 flex gap-4 justify-center">
          <Link href="/auth" className="rounded-xl bg-gray-900 px-8 py-4 text-lg font-semibold text-white shadow-md hover:bg-gray-800 transition">
            Começar Agora
          </Link>
        </div>
      </div>
    </main>
  );
}
