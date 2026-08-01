"use client";

import { useState } from "react";
import ProductGrid from "./ProductGrid";

export default function CategoryTabs({
  categories,
  products,
}) {

  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? products
      : products.filter(
          (item) => item.category_id == active
        );

  return (
    <>
      {/* Categories */}

      <div className="flex gap-3 mb-10 mt-10  flex-wrap text-center tracking-widest ">

        <button
          onClick={() => setActive("all")}
          className={`px-6 py-3 rounded-full ${
            active === "all"
              ? "bg-[var(--primary-button-color)] text-white"
              : "bg-gray-100"
          }`}
        >
          All Categories
        </button>

        {categories.slice(0,4).map((cat)=>(
          <button
            key={cat.id}
            onClick={()=>setActive(cat.id)}
            className={`px-6 py-3 rounded-full ${
              active==cat.id
                ? "bg-[var(--primary-button-color)] text-white"
                : "bg-gray-100"
            }`}
          >
            {cat.name}
          </button>
        ))}

        <button className="underline font-semibold">
          More Categories
        </button>

      </div>

      <ProductGrid products={filtered.slice(0,5)} />

    </>
  );
}