'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function CategoryPage() {
  const params = useParams();
  const slug = '/' + (params.slug as string[]).join('/');

  const API = process.env.NEXT_PUBLIC_API_BASE;
  const [products, setProducts] = useState<any[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!API) return;

    fetch(`${API}/products?categorySlug=${slug}&page=${page}`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(console.error);
  }, [slug, page, API]);

  return (
    <main className="p-4">
      <h1 className="text-xl font-bold mb-4">
        Products in {slug}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <Link
            key={p.sourceId}
            href={`/products/${p.sourceId}`}
            className="border p-3 rounded hover:bg-gray-100"
          >
            {p.title}
          </Link>
        ))}
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={() => setPage((p) => p + 1)}
          className="border px-4 py-2 rounded"
        >
          Load more
        </button>
      </div>
    </main>
  );
}
