


"use client";
import { useState, useEffect } from "react";
import Link from "next/link";


type Product = {
  id: number;
  title: string;
  image: string;
};

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <h1>Product List</h1>

      <div>
        {products.map((p) => (
          <p key={p.id}>
            {/* <img width={50} src={p.image} alt=""/> */}
            <Link href={`/id/${p.id}`}>{p.title}</Link>
          </p>
        ))}
      </div>
    </div>
  );
}
