import Image from "next/image";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

type StrapiProduct = {
  id: number;
  documentId: string;
  name?: string;
  Nume?: string;
  price?: number | string;
  pricce?: number | string;
  description?: string;
  fullDescription?: string;
  FullDescription?: string;
  brand?: string;
  category?: string;
  volume?: string;
  availability?: string;
  ingredients?: string;
  usage?: string;
  image?: {
    url: string;
  } | null;
  Image?: {
    url: string;
  } | null;
};

type ProductsResult = {
  products: StrapiProduct[];
  error?: string;
};

async function getProducts(): Promise<ProductsResult> {
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

  if (!strapiUrl) {
    return {
      products: [],
      error: "NEXT_PUBLIC_STRAPI_URL nu este setat în .env.local.",
    };
  }

  try {
    const response = await fetch(`${strapiUrl}/api/products?populate=*`, {
      cache: "no-store",
    });

    const responseText = await response.text();

    if (!response.ok) {
      return {
        products: [],
        error: `Strapi a răspuns cu status ${response.status}.`,
      };
    }

    const result = JSON.parse(responseText);
    return { products: result.data ?? [] };
  } catch (error) {
    console.error("Nu se poate conecta la Strapi:", error);
    return {
      products: [],
      error:
        "Nu se poate conecta la Strapi. Verifică dacă serverul rulează pe portul 1337.",
    };
  }
}

export default async function Home() {
  const { products, error } = await getProducts();
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
  const featuredProduct = products[0];
  const featuredImagePath = featuredProduct?.image?.url || featuredProduct?.Image?.url;
  const featuredImage = featuredImagePath
    ? `${strapiUrl}${featuredImagePath}`
    : "/images/placeholder.jpg";

  return (
    <main className="min-h-screen">
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
        <div>
          <span className="inline-flex rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-bold text-pink-700 shadow-sm">
            Beauty essentials
          </span>

          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-neutral-950 sm:text-6xl">
            Cosmetice premium pentru rutina ta de zi cu zi
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            Descoperă produse de skincare și makeup alese atent, cu texturi
            moderne, formule eficiente și un stil curat.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-lg bg-neutral-950 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-2"
            >
              Vezi produsele
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center rounded-lg border border-neutral-300 bg-white px-5 py-3 font-semibold text-neutral-950 transition hover:border-pink-300 hover:bg-pink-50 hover:text-pink-700"
            >
              Despre noi
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["6+", "produse"],
              ["24h", "procesare"],
              ["100%", "beauty"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-lg border border-white bg-white/75 p-4 shadow-sm ring-1 ring-neutral-200/70 backdrop-blur"
              >
                <p className="text-2xl font-bold text-neutral-950">{value}</p>
                <p className="text-sm font-medium text-neutral-500">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-lg border border-white bg-white p-3 shadow-2xl shadow-pink-100 ring-1 ring-neutral-200/70">
            <Image
              src={featuredImage}
              alt={featuredProduct?.name || featuredProduct?.Nume || "Beauty product"}
              width={720}
              height={720}
              unoptimized
              className="h-[420px] w-full rounded-lg object-cover"
            />
          </div>
          <div className="absolute bottom-5 left-5 right-5 rounded-lg bg-white/90 p-4 shadow-lg backdrop-blur">
            <p className="text-xs font-bold uppercase tracking-wide text-pink-600">
              Recomandat
            </p>
            <p className="mt-1 font-semibold text-neutral-950">
              {featuredProduct?.name || featuredProduct?.Nume || "Beauty Store"}
            </p>
          </div>
        </div>
      </section>

      <section
        id="products"
        className="mx-auto max-w-7xl px-5 pb-12 sm:px-6 lg:px-8"
      >
        {error ? (
          <div className="mb-8 rounded-lg border border-amber-200 bg-amber-50 p-5 text-amber-900">
            <h2 className="font-semibold">Produsele nu pot fi încărcate.</h2>
            <p className="mt-2 text-sm leading-6">{error}</p>
          </div>
        ) : null}

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-wide text-pink-600">
              Catalog
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">
              Produse populare
            </h2>
          </div>
          <p className="max-w-xl text-neutral-600">
            Alege produse potrivite pentru rutina ta și adaugă-le rapid în coș.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
          {products.map((product) => {
            const imagePath = product.image?.url || product.Image?.url;

            return (
              <ProductCard
                key={product.documentId}
                product={{
                  id: product.id,
                  documentId: product.documentId,
                  name: product.name || product.Nume || "",
                  price: Number(product.price || product.pricce || 0),
                  image: imagePath
                    ? `${strapiUrl}${imagePath}`
                    : "/images/placeholder.jpg",
                  imageSecondary: "",
                  description: product.description || "",
                  fullDescription:
                    product.fullDescription || product.FullDescription || "",
                  benefits: [],
                  ingredients: product.ingredients || "",
                  usage: product.usage || "",
                  category: product.category || "",
                  brand: product.brand || "",
                  volume: product.volume || "",
                  availability: product.availability || "",
                }}
              />
            );
          })}
        </div>
      </section>
    </main>
  );
}
