"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
}

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

interface ProductsClientProps {
  initialData: ProductsResponse;
}

async function fetchProducts(search: string): Promise<ProductsResponse> {
  const url = search
    ? `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`
    : "https://dummyjson.com/products";

  const res = await fetch(url);
  if (!res.ok) throw new Error("Błąd pobierania produktów");
  return res.json();
}

async function addProduct(newProduct: { title: string; price: number; category: string }) {
  const res = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct),
  });

  if (!res.ok) throw new Error("Błąd podczas dodawania produktu");
  return res.json();
}

export default function ProductsClient({ initialData }: ProductsClientProps) {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products", search],
    queryFn: () => fetchProducts(search),
    initialData: search === "" ? initialData : undefined,
    staleTime: 60_000,
  });

  const mutation = useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setTitle("");
      setPrice("");
      setCategory("");
    },
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !category) return;

    mutation.mutate({
      title,
      price: Number(price),
      category,
    });
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleFormSubmit}
        className="space-y-4 rounded-lg border border-emerald-200 bg-emerald-50/40 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/30"
      >
        <h2 className="text-xl font-semibold text-emerald-950 dark:text-emerald-100">
          Dodaj nowy produkt
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            placeholder="Tytuł"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded border border-emerald-300 bg-white p-2 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-50"
            required
          />
          <input
            type="number"
            placeholder="Cena"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="rounded border border-emerald-300 bg-white p-2 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-50"
            required
          />
          <input
            type="text"
            placeholder="Kategoria"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded border border-emerald-300 bg-white p-2 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-50"
            required
          />
        </div>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded bg-emerald-600 px-4 py-2 font-medium text-white transition-colors hover:bg-emerald-700 disabled:bg-emerald-300 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          {mutation.isPending ? "..." : "Dodaj produkt"}
        </button>
        {mutation.isError && (
          <p className="text-sm text-red-500">Wystąpił błąd dodawania produktu.</p>
        )}
        {mutation.isSuccess && (
          <p className="text-sm text-emerald-600 dark:text-emerald-400">Produkt został dodany.</p>
        )}
      </form>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Szukaj produktów..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-emerald-200 bg-white p-3 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-50"
        />

        {isLoading && <p className="text-emerald-700 dark:text-emerald-300">Loading...</p>}
        {isError && <p className="text-red-500">{(error as Error).message}</p>}

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {data?.products.map((product) => (
            <li
              key={product.id}
              className="rounded-lg border border-emerald-200 bg-emerald-50/20 p-4 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/20"
            >
              <h3 className="text-lg font-semibold text-emerald-950 dark:text-emerald-100">
                {product.title}
              </h3>
              <p className="text-sm text-emerald-700 dark:text-emerald-400">
                Kategoria: {product.category}
              </p>
              <p className="mt-2 font-bold text-emerald-600 dark:text-emerald-400">
                ${product.price}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}