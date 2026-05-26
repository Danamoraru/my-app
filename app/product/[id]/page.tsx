import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";

export const dynamic = "force-dynamic";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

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

const productDetailLabels = [
  { key: "brand", label: "Brand" },
  { key: "category", label: "Categorie" },
  { key: "volume", label: "Volum" },
  { key: "availability", label: "Disponibilitate" },
  { key: "ingredients", label: "Ingrediente" },
  { key: "usage", label: "Mod de utilizare" },
] satisfies {
  key: keyof Pick<
    StrapiProduct,
    "brand" | "category" | "volume" | "availability" | "ingredients" | "usage"
  >;
  label: string;
}[];

async function getProduct(documentId: string): Promise<StrapiProduct | null> {
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

  if (!strapiUrl) {
    return null;
  }

  try {
    const response = await fetch(
      `${strapiUrl}/api/products/${documentId}?populate=*`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return null;
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error("Nu se poate conecta la Strapi:", error);
    return null;
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return (
      <main className="min-h-screen px-5 py-10 sm:px-6 lg:px-8">
        <section className="mx-auto max-w-4xl rounded-lg border border-neutral-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-neutral-950">
            Produsul nu a fost găsit.
          </h1>
          <p className="mt-3 text-neutral-600">ID primit: {id}</p>
        </section>
      </main>
    );
  }

  const productName = product.name || product.Nume || "";
  const productPrice = Number(product.price || product.pricce || 0);
  const productDescription =
    product.fullDescription || product.FullDescription || product.description || "";

  const imagePath = product.image?.url || product.Image?.url;
  const imageUrl = imagePath
    ? `${process.env.NEXT_PUBLIC_STRAPI_URL ?? ""}${imagePath}`
    : "/images/placeholder.jpg";
  const cartProduct = {
    id: product.id,
    documentId: product.documentId,
    name: productName,
    price: productPrice,
    image: imageUrl,
    imageSecondary: "",
    description: product.description || "",
    fullDescription: productDescription,
    benefits: [],
    ingredients: product.ingredients || "",
    usage: product.usage || "",
    category: product.category || "",
    brand: product.brand || "",
    volume: product.volume || "",
    availability: product.availability || "",
  };

  return (
    <main className="min-h-screen px-5 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl overflow-hidden rounded-lg border border-white bg-white shadow-xl shadow-pink-100/60 ring-1 ring-neutral-200/70">
        <div className="grid items-start gap-8 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg bg-neutral-100 p-3">
            <Image
              src={imageUrl}
              alt={productName}
              width={700}
              height={700}
              unoptimized
              className="h-[520px] w-full rounded-lg object-cover"
            />
          </div>

          <div>
            <span className="inline-flex rounded-full bg-pink-50 px-3 py-1 text-sm font-bold text-pink-700">
              {product.category || "Beauty"}
            </span>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
              {productName}
            </h1>

            <p className="mt-5 text-3xl font-bold text-pink-600">
              {productPrice} MDL
            </p>

            <p className="mt-6 text-lg leading-8 text-neutral-600">
              {productDescription}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <AddToCartButton product={cartProduct} />
              <span className="text-sm font-medium text-neutral-500">
                {product.availability || "Disponibilitate la cerere"}
              </span>
            </div>

            <dl className="mt-6 grid gap-3 border-t border-neutral-200 pt-6">
              {productDetailLabels.map((detail) => (
                <div
                  key={detail.key}
                  className="grid gap-1 rounded-lg border border-neutral-100 bg-neutral-50 p-4 sm:grid-cols-[160px_1fr]"
                >
                  <dt className="font-semibold text-neutral-950">
                    {detail.label}
                  </dt>
                  <dd className="text-neutral-600">
                    {product[detail.key] || "-"}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
