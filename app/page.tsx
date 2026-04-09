import ParishSearch, { ParishData } from "@/components/ParishSearch";

async function getData(): Promise<ParishData[]> {
  const res = await fetch(
    "https://raw.githubusercontent.com/robertrb63/robertrb63.github.io/main/users3.json",
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

export default async function Home() {
  const data = await getData();

  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 selection:bg-purple-500 selection:text-white">
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 tracking-tight">
          Buscador Parroquial
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Encuentra rápidamente al responsable de tu parroquia.
        </p>
      </div>
      <ParishSearch data={data} />
    </main>
  );
}