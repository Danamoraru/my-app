const values = [
  {
    title: "Produse alese atent",
    description:
      "Selectăm branduri și formule potrivite pentru rutine moderne de skincare, makeup și beauty.",
  },
  {
    title: "Experiență simplă",
    description:
      "Construim un magazin ușor de folosit, cu informații clare și un parcurs de cumpărare plăcut.",
  },
  {
    title: "Frumusețe de zi cu zi",
    description:
      "Punem accent pe produse elegante, practice și ușor de integrat în rutina ta zilnică.",
  },
];

function ValueCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-lg border border-white bg-white p-6 shadow-sm ring-1 ring-neutral-200/70 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-100/70">
      <div className="mb-5 h-1.5 w-12 rounded-full bg-pink-500" />
      <h3 className="text-lg font-semibold text-neutral-950">{title}</h3>
      <p className="mt-3 text-base leading-7 text-neutral-600">{description}</p>
    </article>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen px-5 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-lg border border-white bg-white shadow-xl shadow-pink-100/60 ring-1 ring-neutral-200/70">
          <div className="grid gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-14">
            <div>
          <span className="text-sm font-semibold uppercase tracking-wide text-rose-600">
            Beauty Store
          </span>

          <div className="mt-4 max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
              Despre noi
            </h1>

            <p className="mt-6 text-lg leading-8 text-neutral-600">
              Beauty Store este un magazin online dedicat produselor premium de
              skincare, makeup și beauty.
            </p>

            <p className="mt-4 text-lg leading-8 text-neutral-600">
              Selectăm produse moderne, elegante și potrivite pentru rutina
              zilnică de îngrijire și frumusețe.
            </p>

            <p className="mt-4 text-lg leading-8 text-neutral-600">
              Scopul nostru este să oferim o experiență simplă, plăcută și
              vizuală, într-un magazin online ușor de folosit.
            </p>
          </div>
            </div>

            <div className="rounded-lg bg-[linear-gradient(135deg,#111827_0%,#831843_100%)] p-6 text-white">
              <p className="text-sm font-bold uppercase tracking-wide text-pink-100">
                Filosofia noastră
              </p>
              <p className="mt-4 text-3xl font-bold leading-tight">
                Frumusețea ar trebui să fie simplă, clară și plăcută.
              </p>
              <p className="mt-5 leading-7 text-pink-50">
                De aceea construim un magazin cu produse curate vizual,
                informații directe și o experiență ușor de parcurs.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {values.map((value) => (
            <ValueCard
              key={value.title}
              title={value.title}
              description={value.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
