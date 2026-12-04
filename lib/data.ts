type Product = {
    id: number,
    name: string,
    description: string,
    category: string
}

export const products: Product[] = [
    {
        id: 1,
        name: "iPhone 17",
        description: "Apple smartphone with A19 chip and advanced camera",
        category: "Mobile"
    },
    {
        id: 2,
        name: "Samsung Galaxy S25",
        description: "Samsung flagship smartphone with AMOLED display",
        category: "Mobile"
    },
    {
        id: 3,
        name: "OnePlus 13",
        description: "Android smartphone with fast charging and powerful performance",
        category: "Mobile"
    },
    {
        id: 4,
        name: "Apple Watch Series 10",
        description: "Smartwatch with fitness tracking and health monitoring",
        category: "Watch"
    },
    {
        id: 5,
        name: "Samsung Galaxy Watch 7",
        description: "Smartwatch with sleep tracking and heart rate monitoring",
        category: "Watch"
    },
    {
        id: 6,
        name: "Noise ColorFit Pro 5",
        description: "Budget smartwatch with Bluetooth calling and fitness features",
        category: "Watch"
    },
    {
        id: 7,
        name: "MacBook Air M4",
        description: "Apple laptop with M4 processor and Retina display",
        category: "Laptop"
    },
    {
        id: 8,
        name: "Dell XPS 15",
        description: "Premium laptop with Intel processor and high-resolution display",
        category: "Laptop"
    },
    {
        id: 9,
        name: "HP Pavilion 15",
        description: "Everyday laptop suitable for programming and office work",
        category: "Laptop"
    },
    {
        id: 10,
        name: "Lenovo ThinkPad E14",
        description: "Business laptop with reliable performance and comfortable keyboard",
        category: "Laptop"
    }
];

export  function GetProductById(id:string) {

    return products.find((pr)=>pr.id  == id as string)

}