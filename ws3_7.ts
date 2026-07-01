interface Product {
    id: number;
    name: string;
    price: number;
}

type Status = "Available" | "Out of Stock";

function printProductSummary(product: Product, status: Status): void {
    console.log(`--- Product Summary ---`);
    console.log(`ID: ${product.id}`);
    console.log(`Name: ${product.name}`);
    console.log(`Price: $${product.price}`);
    console.log(`Status: ${status}`);
    console.log(`-----------------------`);
}

const Product: Product = {
    id: 201,
    name: "wannakarn",
    price: 29.99
};

printProductSummary(Product, "Available");

printProductSummary(Product, "Out of Stock");