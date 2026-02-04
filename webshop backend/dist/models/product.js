export class Product {
    constructor(id, name, price, description, availabilityStatus) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.description = description;
        this._id = id;
        this._name = name;
        this._price = price;
        this._description = description;
        this._availabilityStatus = availabilityStatus;
    }
    getProductInfo() {
        return `Product [ID: ${this.id}, Name: ${this.name}, Price: $${this.price.toFixed(2)}${this.description ? ', Description: ' + this.description : ''}${this._availabilityStatus !== undefined ? ', Available: ' + this._availabilityStatus : ''}]`;
    }
    getAvailabilityStatus() {
        if (this._availabilityStatus === undefined) {
            return 'Availability status not set';
        }
        else {
            return this._availabilityStatus ? 'In Stock' : 'Out of Stock';
        }
    }
}
let product = new Product(1, 'Laptop', 250000, 'A high-performance laptop', true);
console.log(product.getProductInfo());
console.log(product.getAvailabilityStatus());
