import Image from "next/image";
import { products } from "@/data/products/productList";

export default function ProductListPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-3xl font-bold text-center mb-8">Product List</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-4"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={300}
              className="rounded-lg object-cover w-full h-48"
            />
            <h2 className="text-lg font-semibold mt-4">{product.name}</h2>
            <p className="text-gray-500 text-sm mt-1">{product.description}</p>
            <div className="flex justify-between items-center mt-3">
              <span className="text-blue-600 font-semibold">${product.price.toFixed(2)}</span>
              <span className={product.quantity == 0? "text-sm text-red-800": "text-sm text-gray-600"}>Qty: {product.quantity}</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
