import Database from "better-sqlite3";
import path from "path";

type DemoProduct = {
    id: number;
    name: string;
    category: string;
    brand: string;
    price: number;
    volume: string;
    availability: string;
    description: string;
};

function getDemoProducts() {
    const databasePath = path.join(process.cwd(), "beauty_store_demo.db");
    const database = new Database(databasePath);

    const products = database
        .prepare("SELECT * FROM products")
        .all() as DemoProduct[];

    database.close();

    return products;
}

export default function DemoDatabasePage() {
    const products = getDemoProducts();

    return (
        <main className="min-h-screen bg-pink-50 px-5 py-10">
            <section className="mx-auto max-w-6xl rounded-2xl bg-white p-8 shadow-md">
                <h1 className="mb-4 text-3xl font-bold text-gray-900">
                    Baza de date demo
                </h1>

                <p className="mb-6 text-gray-600">
                    Această pagină afișează produsele salvate în baza SQLite separată:
                    <strong> beauty_store_demo.db</strong>.
                </p>

                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead>
                            <tr className="bg-pink-100">
                                <th className="border border-pink-200 p-3">ID</th>
                                <th className="border border-pink-200 p-3">Nume</th>
                                <th className="border border-pink-200 p-3">Categorie</th>
                                <th className="border border-pink-200 p-3">Brand</th>
                                <th className="border border-pink-200 p-3">Preț</th>
                                <th className="border border-pink-200 p-3">Volum</th>
                                <th className="border border-pink-200 p-3">Disponibilitate</th>
                                <th className="border border-pink-200 p-3">Descriere</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td className="border border-pink-100 p-3">{product.id}</td>
                                    <td className="border border-pink-100 p-3">{product.name}</td>
                                    <td className="border border-pink-100 p-3">
                                        {product.category}
                                    </td>
                                    <td className="border border-pink-100 p-3">
                                        {product.brand}
                                    </td>
                                    <td className="border border-pink-100 p-3">
                                        {product.price} MDL
                                    </td>
                                    <td className="border border-pink-100 p-3">
                                        {product.volume}
                                    </td>
                                    <td className="border border-pink-100 p-3">
                                        {product.availability}
                                    </td>
                                    <td className="border border-pink-100 p-3">
                                        {product.description}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    );
}