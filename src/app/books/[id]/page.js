import Link from "next/link";
import { notFound } from "next/navigation";
import db from "../../../lib/db";

export default async function ProductDetailPage({ params }) {
  const { id } = await params;

  const [rows] = await db.query(
    `
    SELECT *
    FROM products
    WHERE id = ?
    LIMIT 1
    `,
    [id]
  );

  const product = rows[0];

  if (!product) {
    notFound();
  }

  const productTitle = product.name || product.title || "Product";
  const productImage = product.cover_image;

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link href="/books" className="text-sm font-medium text-gray-600 hover:text-black">
          Back to books
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="aspect-square bg-gray-100 flex items-center justify-center">
            {productImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={productImage}
                alt={productTitle}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-sm text-gray-400">No image</span>
            )}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-gray-500">
            Product detail
          </p>
          <h1 className="text-3xl font-semibold text-(--text-color) sm:text-4xl">
            {productTitle}
          </h1>
        </div>
      </div>
    </section>
  );
}
