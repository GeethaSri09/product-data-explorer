'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type NavItem = {
  title: string;
  slug: string;
};

export default function HomePage() {
  const [items, setItems] = useState<NavItem[]>([]);
  const API = process.env.NEXT_PUBLIC_API_BASE;

  useEffect(() => {
    if (!API) return;

    fetch(`${API}/navigation`)
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(console.error);
  }, [API]);

  return (
    <main className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Product Data Explorer</h1>

       


      <h2 className="text-lg font-semibold mb-2">Browse Sections</h2>
              

      <div className="space-y-3">
        {items.map((item, index) => (
          <Link
            key={`${item.slug}-${index}`}   // ✅ FIX HERE
            href={`/categories${item.slug}`}
            className="block border p-3 rounded hover:bg-gray-100"
          >
            {item.title}
          </Link>
        ))}
      </div>
    </main>
  );
}
