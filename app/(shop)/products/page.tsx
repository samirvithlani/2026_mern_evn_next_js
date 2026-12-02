import { products } from "@/lib/data"
import Link from "next/link"

export default function ProductPage(){
    return <main className="p-8">
        <h1 className="text-3xl">PRODUCTS</h1>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {
                products.map((p)=>{
                    return<Link href={`/products/${p.id}`} className="rounded-lg bordered p-4 hover:shadow-md bg-gray-300">
                        <h2 className="font-semibold">{p.name}</h2>
                        <p className="text-gray-600">{p.category}</p>
                    </Link>
                })
            }
        </div>
    </main>
}