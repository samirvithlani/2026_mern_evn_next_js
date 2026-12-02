import Navbar from "@/components/Navbar";
import React from "react";

export default function ShopLayout({children}:{children:React.ReactNode}){
    return <main>
        <Navbar/>
        {children}
    </main>
}