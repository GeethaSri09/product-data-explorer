'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_BASE!;

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-4">Loading product...</p>;
  if (!product) return <p className="p-4">Product not found</p>;

  return (
    <main className="p-4 max-w-4xl mx-auto">
      <Link
        href={`/categories${product.categorySlug}`}
        className="text-blue-600 underline text-sm"
      >
        ← Back to category
      </Link>

      <div className="grid md:grid-cols-2 gap-6 mt-4">
        {/* Image */}
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-96 object-contain border"
          />
        ) : (
          <div className="w-full h-96 border flex items-center justify-center text-gray-400">
            No image available
          </div>
        )}

        {/* Details */}
        <div>
          <h1 className="text-2xl font-bold mb-2">
            {product.title}
          </h1>

          <p className="text-sm text-gray-600 mb-2">
            Category: {product.categorySlug}
          </p>

          <p className="text-xs text-gray-500">
            Product ID: {product.sourceId}
          </p>
        </div>
      </div>
    </main>
  );
}
