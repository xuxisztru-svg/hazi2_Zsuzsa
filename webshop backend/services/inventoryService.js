export class InventoryService {
    constructor() {
        this.products = [];
        // További metódusok implementálása szükséges
    }
    addProduct(product) {
        this.products.push(product);
    }
    removeProductById(productId) {
        this.products = this.products.filter(product => product.id !== productId);
    }
    findProductById(productId) {
        return this.products.find(product => product.id === parseInt(productId));
    }
}
