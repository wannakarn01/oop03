type Category = "Electronics" | "Clothing" | "Food";

interface Product {
    id: number;
    name: string;
    category: Category;
    price: number;
}

const products: Product[] = [
    { id: 101, name: "Laptop", category: "Electronics", price: 999 },
    { id: 102, name: "T-Shirt", category: "Clothing", price: 25 },
    { id: 103, name: "Apple", category: "Food", price: 1.5 },
    { id: 104, name: "Headphones", category: "Electronics", price: 150 },
    { id: 105, name: "Jeans", category: "Clothing", price: 60 }
];

function filterProductsByCategory(productList: Product[], filterCategory: Category): Product[] {
    return productList.filter(product => product.category === filterCategory);
}

const electronics = filterProductsByCategory(products, "Electronics");
console.log("Electronics Products:", electronics);