import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";

type Product = {
  id: number;
  documentId: string;
  name: string;
  price: number;
  image: string;
  imageSecondary: string;
  description: string;
  fullDescription: string;
  benefits: string[];
  ingredients: string;
  usage: string;
  category: string;
  brand: string;
  volume: string;
  availability: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-white bg-white shadow-sm ring-1 ring-neutral-200/70 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-100/70">
      <div className="relative overflow-hidden bg-neutral-100">
        <Image
          src={product.image}
          alt={product.name}
          width={520}
          height={520}
          unoptimized
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-pink-700 shadow-sm backdrop-blur">
          {product.category || "Beauty"}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-neutral-400">
          {product.brand || "Beauty Store"}
        </p>

        <h3 className="mb-2 text-xl font-semibold leading-tight text-neutral-950">
          {product.name}
        </h3>

        <p className="mb-4 line-clamp-3 flex-1 leading-7 text-neutral-600">
          {product.description}
        </p>

        <p className="mb-4 text-2xl font-bold text-pink-600">
          {product.price} MDL
        </p>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href={`/product/${product.documentId}`}
            className="inline-flex items-center justify-center rounded-lg border border-neutral-950 bg-white px-4 py-2.5 font-semibold text-neutral-950 transition hover:bg-neutral-950 hover:text-white focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-2"
          >
            Detalii
          </Link>

          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
