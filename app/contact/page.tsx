const contactItems = [
  {
    label: "Email",
    value: "contact@beautystore.com",
    hint: "Răspundem în cel mai scurt timp.",
  },
  {
    label: "Telefon",
    value: "+373 600 00000",
    hint: "Pentru întrebări rapide despre comenzi.",
  },
  {
    label: "Adresă",
    value: "Chișinău, Moldova",
    hint: "Disponibil pentru livrări locale.",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen px-5 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl overflow-hidden rounded-lg border border-white bg-white shadow-xl shadow-pink-100/60 ring-1 ring-neutral-200/70">
        <div className="bg-neutral-950 px-6 py-10 text-white sm:px-10">
          <span className="text-sm font-bold uppercase tracking-wide text-pink-200">
            Suntem aici
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">Contact</h1>
          <p className="mt-4 max-w-2xl leading-7 text-neutral-300">
            Scrie-ne pentru întrebări despre produse, livrare sau recomandări
            pentru rutina ta.
          </p>
        </div>

        <div className="grid gap-4 p-6 sm:p-10">
          {contactItems.map((item) => (
            <article
              key={item.label}
              className="rounded-lg border border-neutral-200 bg-neutral-50 p-5 transition hover:border-pink-200 hover:bg-pink-50/60"
            >
              <h3 className="mb-2 font-semibold text-neutral-950">
                {item.label}
              </h3>
              <p className="text-lg font-bold text-pink-600">{item.value}</p>
              <p className="mt-2 text-sm text-neutral-500">{item.hint}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
