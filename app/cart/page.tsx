"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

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

export default function CartPage() {
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [fullName, setFullName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(storedCart);
  }, []);

  const totalPrice = useMemo(() => {
    return cartItems.reduce((sum, product) => sum + product.price, 0);
  }, [cartItems]);

  const removeFromCart = (productId: number) => {
    const updatedCart = cartItems.filter((product) => product.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handleCheckout = async () => {
    if (!fullName || !emailAddress || !deliveryAddress) {
      alert("Completează toate câmpurile.");
      return;
    }

    if (cartItems.length === 0) {
      alert("Coșul este gol.");
      return;
    }

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            fullName,
            email: emailAddress,
            address: deliveryAddress,
            totalPrice,
            products: cartItems,
          },
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error(result);
        throw new Error("Eroare la trimitere");
      }

      alert("Comanda a fost trimisă cu succes! 🎉");

      localStorage.removeItem("cart");
      setCartItems([]);
      setFullName("");
      setEmailAddress("");
      setDeliveryAddress("");
    } catch (error) {
      console.error(error);
      alert("Eroare la trimiterea comenzii.");
    }
  };

  return (
    <main className="min-h-screen px-5 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto mb-8 max-w-7xl">
        <span className="text-sm font-bold uppercase tracking-wide text-pink-600">
          Checkout
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-neutral-950">
          Coșul meu
        </h1>
        <p className="mt-3 max-w-2xl text-neutral-600">
          Verifică produsele selectate și completează datele pentru finalizarea
          comenzii.
        </p>
      </div>

      <section className="mx-auto grid max-w-7xl items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-lg border border-white bg-white p-6 shadow-xl shadow-pink-100/50 ring-1 ring-neutral-200/70">
          {cartItems.length === 0 ? (
            <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center">
              <p className="text-xl font-semibold text-neutral-950">
                Coșul este gol.
              </p>
              <p className="mt-2 text-neutral-600">
                Adaugă câteva produse preferate și revino aici pentru checkout.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {cartItems.map((product) => (
                <div
                  key={product.id}
                  className="grid gap-4 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm transition hover:border-pink-200 hover:shadow-md sm:grid-cols-[110px_1fr_auto] sm:items-center"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={110}
                    height={110}
                    unoptimized
                    className="h-28 w-28 rounded-lg object-cover"
                  />

                  <div>
                    <h3 className="mb-2 font-semibold text-neutral-950">
                      {product.name}
                    </h3>

                    <p className="mb-2 line-clamp-2 text-neutral-600">
                      {product.description}
                    </p>

                    <p className="font-bold text-pink-500">
                      {product.price} MDL
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    className="w-fit cursor-pointer rounded-lg border border-neutral-300 bg-white px-4 py-2.5 font-semibold text-neutral-800 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
                  >
                    Șterge
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-lg border border-white bg-white p-6 shadow-xl shadow-pink-100/50 ring-1 ring-neutral-200/70 lg:sticky lg:top-28">
          <h2 className="text-2xl font-bold tracking-tight text-neutral-950">
            Finalizare comandă
          </h2>
          <p className="mt-2 text-sm leading-6 text-neutral-500">
            Datele tale sunt folosite doar pentru procesarea comenzii.
          </p>

          <div className="mb-5 mt-5 grid gap-3.5">
            <input
              type="text"
              placeholder="Nume complet"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className="rounded-lg border border-neutral-300 px-3 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
            />

            <input
              type="email"
              placeholder="Email"
              value={emailAddress}
              onChange={(event) => setEmailAddress(event.target.value)}
              className="rounded-lg border border-neutral-300 px-3 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
            />

            <textarea
              placeholder="Adresa de livrare"
              value={deliveryAddress}
              onChange={(event) => setDeliveryAddress(event.target.value)}
              rows={4}
              className="resize-y rounded-lg border border-neutral-300 px-3 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
            />
          </div>

          <div className="mb-5 flex justify-between text-lg font-bold text-neutral-950">
            <span>Total:</span>
            <span className="text-pink-500">{totalPrice} MDL</span>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            className="w-full cursor-pointer rounded-lg bg-pink-500 px-4 py-3.5 font-bold text-white transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
          >
            Finalizează comanda
          </button>
        </div>
      </section>
    </main>
  );
}
