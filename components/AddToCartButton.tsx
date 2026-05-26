"use client";

type Product = {
  id: number;
  documentId?: string;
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

export default function AddToCartButton({ product }: { product: Product }) {
  const handleAddToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingProduct = existingCart.find(
      (cartProduct: Product) => cartProduct.id === product.id
    );

    if (existingProduct) {
      alert("Produsul este deja în coș.");
      return;
    }

    existingCart.push(product);
    localStorage.setItem("cart", JSON.stringify(existingCart));
    alert("Produs adăugat în coș.");
  };

  return (
    <button
      onClick={handleAddToCart}
      type="button"
      className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-pink-500 bg-pink-500 px-4 py-2.5 font-semibold text-white shadow-sm shadow-pink-200 transition hover:border-pink-600 hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
    >
      Adaugă în coș
    </button>
  );
}
