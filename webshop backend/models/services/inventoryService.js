export class InventoryService {
    constructor() {
        this.products = [];
    }
    addProduct(product) {
        this.products.push(product);
    }
    removeProductById(productId) {
        this.products = this.products.filter(product => product.id !== productId);
    }
}
