import ProductsClient from "./ProductsClient";

async function getData() {
  const res = await fetch("https://dummyjson.com/products", {
    next: {
      revalidate: 60,
      tags: ["products"],
    },
  });

  if (!res.ok) {
    throw new Error("Nie udało się pobrać produktów z serwera");
  }

  return res.json();
}

export default async function Home() {
  const initialData = await getData();

  return (
    <main className="min-h-screen bg-zinc-50 p-8 text-black dark:bg-black dark:text-zinc-50">
      <div className="mx-auto max-w-4xl space-y-8">
        <h1 className="text-3xl font-bold tracking-tight">Katalog produktów</h1>
        <ProductsClient initialData={initialData} />
      </div>
    </main>
  );
}