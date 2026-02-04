import { Product } from "../models/product";

export class InventoryService {
    private products: Product[] = [];

    public addProduct(product: Product): void {
        this.products.push(product);
    }

    public removeProductById(productId: number): void {
        this.products = this.products.filter(product => product.id !== productId);
    }

    public findProductById(productId: string): Product | undefined {
        return this.products.find(product => product.id === parseInt(productId));
    }

    // További metódusok implementálása szükséges
}