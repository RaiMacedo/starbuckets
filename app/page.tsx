type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

async function getProducts(): Promise<Product[]> {
  const res = await fetch("http://localhost:3000/api/products",{
    cache: "no-store",
  });

  return res.json();
}

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-secondary p-10">
      <h1 className="text-3xl font-bold text-primary mb-8">
          Starbuckets Menu ☕
      </h1>

      <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <li
            key={product.id}
            className="bg-white rounded-xl shadow p-5"
          >
            <h2 className="font-semibold text-lg">
              {product.name}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              {product.description}
            </p>

            <p className="mt-4 font-bold text-primary">
              R$: {product.price.toFixed(2)}
            </p>

          </li>
        ))}
      </ul>
    </main>
  );
}
