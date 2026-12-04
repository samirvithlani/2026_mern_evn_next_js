import { products } from "@/lib/data"
import Link from "next/link"
import { Suspense } from "react"

async function ProductList ({category}:{category:string}){

    const filteredProducts =category ? products.filter((pr)=>pr.category == category) :products
      return <main className="p-8">
     
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {
                filteredProducts.map((p)=>{
                    return<Link href={`/products/${p.id}`} className="rounded-lg bordered p-4 hover:shadow-md bg-gray-300">
                        <h2 className="font-semibold">{p.name}</h2>
                        <p className="text-gray-600">{p.category}</p>
                    </Link>
                })
            }
        </div>
    </main>
}

export default async function ProductPage({searchParams}:{searchParams:Promise<{category:string}>}){

    const {category} = await searchParams
    //const filteredProducts = products.filter((pr)=>pr.category == category)

    return <main>
       <h1 className="text-3xl">PRODUCTS</h1>
        <div className="mt-4 flex gap-2 text=sm">
            <Link href="/products?">ALL</Link>
            <Link href="/products?category=Laptop">Laptop</Link>
            <Link href="/products?category=Mobile">Mobile</Link>
            <Link href="/products?category=Watch">Watch</Link>
        </div>
        <Suspense fallback="loading..">
            <ProductList category={category}></ProductList>
        </Suspense>
        </main>

  
}